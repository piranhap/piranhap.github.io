#!/usr/bin/env python3
"""Tiny, dependency-free helper for this static site (Python 3.9+ stdlib only).

The HTML files are the source of truth. Each post in blog/ carries its own
metadata in <head>:

    <meta name="date" content="2026-12-14" />   (YYYY-MM-DD, or YYYY-MM)
    <meta name="kind" content="bench log" />     (optional label on the card)
    <meta name="summary" content="..." />        (one line for the post card)

Commands:
    python3 tools/site.py new "Post title" [--format bench|project|build]
                                           [--slug my-post] [--summary "..."]
        Create blog/<slug>.html from blog/_template.html, then run sync.

    python3 tools/site.py sync
        Regenerate the post list in blog/index.html, the 3 latest posts on
        index.html, and feed.xml from the posts' metadata.

    python3 tools/site.py check
        What CI runs: HTML is well-formed, internal links resolve, every post
        has its metadata, and the generated parts are up to date.

    python3 tools/site.py build [OUT_DIR]
        Copy only the public files into OUT_DIR (default: _site) for deploy.

Files in blog/ starting with "_" (like the template) are never listed or deployed.
"""
from __future__ import annotations

import argparse
import datetime as dt
import html
import re
import shutil
import sys
from email.utils import format_datetime
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / "blog"
SITE_URL = "https://piranhap.github.io/"
FEED_TITLE = "Daniel Munoz — notes from the bench"
FEED_DESC = "Builder notes: security, DFIR, systems, small models. Learn it all · teach it forward · no gatekeeping."
LATEST_ON_HOME = 3
PUBLIC_ROOT_FILES = ["index.html", "style.css", "script.js", "feed.xml"]
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

FORMATS = {
    "bench": ("bench log", """
    <h2>Symptom</h2>
    <p>What I saw.</p>

    <h2>Root cause</h2>
    <p>What was actually going on.</p>

    <h2>Fix</h2>
    <pre><code>the command / config / diff</code></pre>

    <h2>Why it matters</h2>
    <p>The lesson, in one or two sentences.</p>
"""),
    "project": ("project note", """
    <p>What it is, in one or two sentences, and a link to the repo.</p>

    <h2>Why I built it</h2>
    <p>The itch.</p>

    <h2>How it works</h2>
    <p>The interesting parts, not the whole README.</p>

    <h2>What I'd change</h2>
    <p>Honest list.</p>
"""),
    "build": ("build log", """
    <h2>What I did</h2>
    <ul>
      <li>…</li>
    </ul>

    <h2>What broke</h2>
    <p>…</p>

    <h2>Next</h2>
    <ul>
      <li>…</li>
    </ul>
"""),
}


# ---------------------------------------------------------------- posts

class Post:
    def __init__(self, path: Path):
        self.path = path
        self.slug = path.stem
        text = path.read_text(encoding="utf-8")
        self.title = _meta_h1(text)
        self.date = _meta(text, "date")
        self.kind = _meta(text, "kind")
        self.summary = _meta(text, "summary") or _meta(text, "description")
        self.draft = 'class="draft-note"' in text

    @property
    def sort_key(self):
        return self.date or ""

    @property
    def label(self) -> str:
        y, m = self.date.split("-")[:2]
        parts = [f"{MONTHS[int(m) - 1]} {y}"]
        if self.kind:
            parts.append(self.kind)
        elif self.draft:
            parts.append("draft note")
        return " · ".join(parts)

    @property
    def pub_datetime(self) -> dt.datetime:
        bits = [int(b) for b in self.date.split("-")]
        y, m, d = (bits + [1])[:3]
        return dt.datetime(y, m, d, 12, 0, tzinfo=dt.timezone.utc)

    def problems(self) -> list[str]:
        out = []
        if not self.title:
            out.append("missing <h1>")
        if not self.date or not re.fullmatch(r"\d{4}-\d{2}(-\d{2})?", self.date):
            out.append('missing or invalid <meta name="date"> (YYYY-MM-DD or YYYY-MM)')
        if not self.summary:
            out.append('missing <meta name="summary">')
        return out


def _meta(text: str, name: str) -> str:
    m = re.search(rf'<meta name="{name}" content="([^"]*)"', text)
    return html.unescape(m.group(1)).strip() if m else ""


def _meta_h1(text: str) -> str:
    m = re.search(r"<h1>(.*?)</h1>", text, re.S)
    return html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else ""


def load_posts() -> list[Post]:
    posts = [Post(p) for p in BLOG.glob("*.html") if not p.name.startswith("_") and p.name != "index.html"]
    # newest first; same date -> alphabetical by slug
    posts.sort(key=lambda p: p.slug)
    posts.sort(key=lambda p: p.sort_key, reverse=True)
    return posts


# ---------------------------------------------------------------- rendering

def card(post: Post, *, href_prefix: str, heading: str, extra_class: str = "") -> str:
    cls = "blog-card" + (f" {extra_class}" if extra_class else "")
    e = html.escape
    return (
        f'      <a class="{cls}" href="{href_prefix}{post.slug}.html">\n'
        f'        <span class="blog-date">{e(post.label)}</span>\n'
        f"        <{heading}>{e(post.title, quote=False)}</{heading}>\n"
        f"        <p>{e(post.summary, quote=False)}</p>\n"
        f"      </a>\n"
    )


def replace_region(text: str, name: str, body: str, path: Path) -> str:
    pat = re.compile(rf"(<!-- {name}:start[^>]*-->\n)(.*?)(\s*<!-- {name}:end -->)", re.S)
    if not pat.search(text):
        sys.exit(f"error: {path.relative_to(ROOT)} is missing the <!-- {name}:start/end --> markers")
    return pat.sub(lambda m: m.group(1) + body.rstrip("\n") + m.group(3), text, count=1)


def render_feed(posts: list[Post]) -> str:
    e = html.escape
    items = []
    for p in posts:
        url = f"{SITE_URL}blog/{p.slug}.html"
        items.append(
            "    <item>\n"
            f"      <title>{e(p.title)}</title>\n"
            f"      <link>{url}</link>\n"
            f"      <guid>{url}</guid>\n"
            f"      <pubDate>{format_datetime(p.pub_datetime)}</pubDate>\n"
            f"      <description>{e(p.summary)}</description>\n"
            "    </item>\n"
        )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0">\n'
        "  <channel>\n"
        f"    <title>{e(FEED_TITLE)}</title>\n"
        f"    <link>{SITE_URL}</link>\n"
        f"    <description>{e(FEED_DESC)}</description>\n"
        "    <language>en</language>\n"
        + "".join(items)
        + "  </channel>\n</rss>\n"
    )


def generated() -> dict[Path, str]:
    """Return {path: expected full content} for every generated file."""
    posts = load_posts()
    bad = {p.path.name: p.problems() for p in posts if p.problems()}
    if bad:
        for name, probs in bad.items():
            print(f"error: blog/{name}: " + "; ".join(probs), file=sys.stderr)
        sys.exit(1)

    out = {}
    idx = BLOG / "index.html"
    out[idx] = replace_region(
        idx.read_text(encoding="utf-8"), "posts",
        "".join(card(p, href_prefix="", heading="h2") for p in posts), idx)
    home = ROOT / "index.html"
    out[home] = replace_region(
        home.read_text(encoding="utf-8"), "latest",
        "".join(card(p, href_prefix="blog/", heading="h3", extra_class="reveal") for p in posts[:LATEST_ON_HOME]), home)
    out[ROOT / "feed.xml"] = render_feed(posts)
    return out


# ---------------------------------------------------------------- commands

def cmd_sync(_args) -> None:
    for path, content in generated().items():
        old = path.read_text(encoding="utf-8") if path.exists() else None
        if old != content:
            path.write_text(content, encoding="utf-8")
            print(f"updated {path.relative_to(ROOT)}")
    print("sync done")


def slugify(title: str) -> str:
    s = title.lower()
    s = re.sub(r"[áàä]", "a", s); s = re.sub(r"[éèë]", "e", s); s = re.sub(r"[íìï]", "i", s)
    s = re.sub(r"[óòö]", "o", s); s = re.sub(r"[úùü]", "u", s); s = s.replace("ñ", "n")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:60] or "post"


def cmd_new(args) -> None:
    slug = args.slug or slugify(args.title)
    dest = BLOG / f"{slug}.html"
    if dest.exists():
        sys.exit(f"error: {dest.relative_to(ROOT)} already exists (use --slug)")
    kind, body = FORMATS[args.format]
    today = dt.date.today()
    summary = args.summary or "TODO: one line for the post card."
    t = (BLOG / "_template.html").read_text(encoding="utf-8")
    e = html.escape
    t = re.sub(r"\n\s*<!--\s*POST TEMPLATE.*?-->", "", t, count=1, flags=re.S)
    t = re.sub(r"(<!-- body:start -->\n).*?(\s*<!-- body:end -->)",
               lambda m: m.group(1) + body.strip("\n") + m.group(2), t, count=1, flags=re.S)
    t = t.replace('content="YYYY-MM-DD"', f'content="{today.isoformat()}"')
    t = t.replace('content="bench log"', f'content="{kind}"')
    t = t.replace("ONE-LINE SUMMARY FOR THE POST CARD", e(summary))
    t = t.replace("ONE-SENTENCE DESCRIPTION", e(summary))
    t = t.replace("<title>TITLE", f"<title>{e(args.title, quote=False)}")
    t = t.replace("<h1>TITLE</h1>", f"<h1>{e(args.title, quote=False)}</h1>")
    t = t.replace("MON YYYY", f"{MONTHS[today.month - 1]} {today.year}")
    t = t.replace("bench log · TAG · TAG", f"{kind} · TAG")
    dest.write_text(t, encoding="utf-8")
    print(f"created {dest.relative_to(ROOT)}  (edit it, then remove the draft-note line when done)")
    cmd_sync(args)


class _Checker(HTMLParser):
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

    def __init__(self):
        super().__init__()
        self.stack, self.errors, self.hrefs = [], [], []

    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ("href", "src") and v:
                self.hrefs.append(v)
        if tag not in self.VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_endtag(self, tag):
        if tag in self.VOID:
            return
        if self.stack and self.stack[-1][0] == tag:
            self.stack.pop()
        else:
            self.errors.append(f"line {self.getpos()[0]}: unexpected </{tag}>")


def cmd_check(_args) -> None:
    problems = []
    pages = [ROOT / "index.html", *sorted(BLOG.glob("*.html"))]
    ids = {}
    for page in pages:
        text = page.read_text(encoding="utf-8")
        ids[page] = set(re.findall(r'\sid="([^"]+)"', text))
    for page in pages:
        rel = page.relative_to(ROOT)
        c = _Checker()
        c.feed(page.read_text(encoding="utf-8"))
        problems += [f"{rel}: {err}" for err in c.errors]
        problems += [f"{rel}: <{t}> opened on line {ln} never closed" for t, ln in c.stack]
        for href in c.hrefs:
            if re.match(r"^(https?:|mailto:|data:|#$)", href):
                continue
            target, _, frag = href.partition("#")
            dest = page if not target else (page.parent / target).resolve()
            if dest.is_dir():
                dest = dest / "index.html"
            if not dest.exists():
                problems.append(f"{rel}: broken link {href}")
            elif dest.name.startswith("_") and not page.name.startswith("_"):
                problems.append(f"{rel}: links to unpublished file {href}")
            elif frag and dest in ids and frag not in ids[dest]:
                problems.append(f"{rel}: missing anchor {href}")
    for path, content in generated().items():
        if not path.exists() or path.read_text(encoding="utf-8") != content:
            problems.append(f"{path.relative_to(ROOT)}: out of date — run `python3 tools/site.py sync`")
    if problems:
        print("\n".join(problems), file=sys.stderr)
        sys.exit(f"check failed: {len(problems)} problem(s)")
    print(f"check ok: {len(pages)} pages, {len(load_posts())} posts")


def cmd_build(args) -> None:
    out = (ROOT / args.out_dir).resolve()
    if out == ROOT or ROOT not in out.parents:
        sys.exit("error: OUT_DIR must be a subdirectory of the repo")
    if out.exists():
        shutil.rmtree(out)
    (out / "blog").mkdir(parents=True)
    for name in PUBLIC_ROOT_FILES:
        shutil.copy2(ROOT / name, out / name)
    for p in BLOG.glob("*.html"):
        if not p.name.startswith("_"):
            shutil.copy2(p, out / "blog" / p.name)
    (out / ".nojekyll").touch()
    print(f"built {out.relative_to(ROOT)}/ ({sum(1 for f in out.rglob('*') if f.is_file())} files)")


def main() -> None:
    ap = argparse.ArgumentParser(description="Helper for the static site. See the module docstring.")
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new", help="create a post from the template")
    n.add_argument("title")
    n.add_argument("--format", choices=sorted(FORMATS), default="bench")
    n.add_argument("--slug")
    n.add_argument("--summary")
    n.set_defaults(func=cmd_new)
    sub.add_parser("sync", help="regenerate post lists and feed.xml").set_defaults(func=cmd_sync)
    sub.add_parser("check", help="validate HTML, links and generated files").set_defaults(func=cmd_check)
    b = sub.add_parser("build", help="copy public files to OUT_DIR for deploy")
    b.add_argument("out_dir", nargs="?", default="_site")
    b.set_defaults(func=cmd_build)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
