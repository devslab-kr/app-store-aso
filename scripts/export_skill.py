"""Build the uploadable skill and standalone Markdown from the same sources."""

import argparse
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "app-store-aso"


def standalone(sources):
    instructions = sources["SKILL.md"].decode("utf-8").replace("\r\n", "\n")
    _, delimiter, body = instructions.partition("\n---\n")
    if not instructions.startswith("---\n") or not delimiter:
        raise ValueError("Missing SKILL.md frontmatter")
    title, rest = body.strip().split("\n", 1)
    parts = [
        title,
        "Use only evidence the user provided or authorized you to access. "
        "Mark unavailable checks as unknown. No installation is required.",
        rest.strip(),
    ]
    for name, data in sources.items():
        if not name.startswith("references/"):
            continue
        content = data.decode("utf-8").replace("\r\n", "\n").strip()
        parts.append(f'<a name="ref-{Path(name).stem}"></a>')
        if name.endswith(".md"):
            parts.append(re.sub(r"^#(?=#* )", "##", content, flags=re.MULTILINE))
        elif name == "references/checklist.json":
            parts.append("## 점검 항목\n\n```json\n" + content + "\n```")
        else:
            raise ValueError(f"Unsupported reference format: {name}")

    def anchor(match):
        target = "references/" + match.group(1)
        if target not in sources:
            raise ValueError(f"Missing reference: {target}")
        return f"](#ref-{Path(target).stem})"

    parts.extend(["## License", sources["LICENSE"].decode("utf-8").strip()])
    return re.sub(r"\]\((?:references/)?([\w-]+\.(?:md|json))\)", anchor,
                  "\n\n".join(parts)) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="existing output directory")
    output = parser.parse_args().output
    if not output.is_dir():
        parser.error(f"Not a directory: {output}")

    sources = {"SKILL.md": (SKILL / "SKILL.md").read_bytes()}
    for path in sorted((SKILL / "references").iterdir()):
        sources[f"references/{path.name}"] = path.read_bytes()
    sources["LICENSE"] = (ROOT / "LICENSE").read_bytes()
    document = standalone(sources)
    with ZipFile(output / "app-store-aso.zip", "w") as archive:
        for name, data in sources.items():
            entry = ZipInfo(f"app-store-aso/{name}")
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
    (output / "app-store-aso.md").write_bytes(document.encode("utf-8"))


if __name__ == "__main__":
    main()
