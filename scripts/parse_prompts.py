#!/usr/bin/env python3
"""Parse the two "400 Suno ready prompts" Google Docs (exported as Markdown)
into a single JSON library consumed by the web app.

Usage:
  gdrive readonly export <id> /tmp/res/p1.md --format md
  python3 scripts/parse_prompts.py /tmp/res/p1.md /tmp/res/p2.md > src/data/prompts.json
  node scripts/clean_prompts.mjs
"""
import json
import re
import sys

CAT_RE = re.compile(r"^###\s+\*\*(\d+)\\?\.\s*(.+?)\*\*\s*$")
ITEM_RE = re.compile(r"^>\s*(\d+)\.\s+(.*)$")
RANGE_RE = re.compile(r"\s*\((?:Prompts\s*)?\d+\s*[–-]\s*\d+\)\s*$")


def clean(s: str) -> str:
    s = s.replace("\\&", "&").replace("\\-", "-").replace("\\=", "=").replace("\\>", ">")
    s = s.replace("\\[", "[").replace("\\]", "]").replace("\\~", "~").replace("\\*", "*")
    s = s.replace("\\_", "_").replace("\\|", "|").replace("\\.", ".").replace("\\+", "+")
    s = s.replace("\\#", "#").replace("\\!", "!")
    return re.sub(r"\s+", " ", s).strip()


def strip_md(s: str) -> str:
    return clean(s.replace("**", "").replace("*", ""))


def auto_title(text: str) -> str:
    first = re.split(r"[,;]", text)[0]
    first = re.sub(r"\b\d{2,3}\s*BPM\b", "", first, flags=re.I).strip(" .")
    words = first.split()
    if len(words) > 7:
        first = " ".join(words[:7])
    return first[:1].upper() + first[1:]


def parse(path: str, collection: str):
    lines = open(path, encoding="utf-8").read().splitlines()
    cats, prompts = [], []
    cur = None
    for raw in lines:
        line = raw.rstrip()
        m = CAT_RE.match(line)
        if m:
            name = clean(RANGE_RE.sub("", m.group(2)))
            cur = {
                "id": f"{collection}{int(m.group(1)):02d}",
                "collection": collection,
                "index": int(m.group(1)),
                "name": name,
                "notes": [],
                "exclude": "",
                "model": "",
            }
            cats.append(cur)
            continue
        if cur is None:
            continue
        mi = ITEM_RE.match(line)
        if mi:
            body = mi.group(2).strip()
            title = None
            tm = re.match(r"^\*\*(.+?)\*\*\s*:\s*(.*)$", body)
            if tm:
                title, body = tm.group(1), tm.group(2)
            else:
                tm = re.match(r"^([^:;,]{3,70}):\s+(.*)$", body)
                if tm and not re.search(r"\d+\s*BPM", tm.group(1), re.I):
                    title, body = tm.group(1), tm.group(2)
            text = clean(body)
            title = clean(title) if title else auto_title(text)
            n = len(prompts) + 1
            prompts.append({
                "id": f"{collection}{n:03d}",
                "collection": collection,
                "n": n,
                "cat": cur["id"],
                "title": title,
                "text": text,
            })
            continue
        # category notes: italic line (collection A) or bullet lines (collection B)
        nm = re.match(r"^\*(.+)\*\s*$", line)
        bm = re.match(r"^>\s*\*\s+(.*)$", line)
        note = None
        if nm and not line.startswith("**"):
            note = strip_md(nm.group(1))
        elif bm:
            note = strip_md(bm.group(1))
        if note:
            cur["notes"].append(note)
            ex = re.search(r"Exclude Styles[^:]*:\s*([^|]+?)(?:\(|$|\|)", note)
            if ex and not cur["exclude"]:
                cur["exclude"] = ex.group(1).strip(" .)(")
            mo = re.search(r"Recommended Model:\s*([^|]+)", note)
            if mo:
                cur["model"] = mo.group(1).strip()
    return cats, prompts


def main():
    a_cats, a_prompts = parse(sys.argv[1], "A")
    b_cats, b_prompts = parse(sys.argv[2], "B")
    for c in a_cats:
        if not c["exclude"] and c["index"] == 20:
            # Derived from the category note (duets + minus-one beds)
            c["exclude"] = "muddied vocal blend, lead melody, solos, vocal-like hooks"
    out = {
        "collections": {
            "A": "Producer Brief Library · Vol. 1",
            "B": "Producer Brief Library · Vol. 2",
        },
        "categories": a_cats + b_cats,
        "prompts": a_prompts + b_prompts,
    }
    sys.stderr.write(
        f"A: {len(a_cats)} cats / {len(a_prompts)} prompts · B: {len(b_cats)} cats / {len(b_prompts)} prompts\n"
    )
    json.dump(out, sys.stdout, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
