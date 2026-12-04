import json
import re
import sys
import uuid
import zipfile
from pathlib import Path

UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.IGNORECASE)
RDE_FILES = ["dataset.json", "historical_records.json", "observations.json"]


def own_ids(source):
    ids = set()
    for name in RDE_FILES:
        ids |= {o["id"].lower() for o in json.loads((source / name).read_text())["rde_objects"]}
    for path in (source / "iiif").rglob("*.json"):
        ids |= {u.lower() for u in UUID.findall(path.read_text())}
    return ids


def main():
    source, slug, output = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
    old_slug = json.loads((source / "dataset.json").read_text())["rde_objects"][0]["slug"]
    namespace = uuid.uuid5(uuid.NAMESPACE_URL, f"https://timeatlas.eu/docs/{slug}")
    mapping = {old: str(uuid.uuid5(namespace, old)) for old in own_ids(source)}

    def rewrite(text):
        text = UUID.sub(lambda m: mapping.get(m.group(0).lower(), m.group(0)), text)
        return text.replace(f'"{old_slug}"', f'"{slug}"')

    files = [source / name for name in RDE_FILES] + sorted((source / "iiif").rglob("*.json"))
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as z:
        for path in files:
            rel = path.relative_to(source).as_posix()
            rel = UUID.sub(lambda m: mapping.get(m.group(0).lower(), m.group(0)), rel)
            z.writestr(f"datasets/{slug}/{rel}", rewrite(path.read_text()))
    print(output, len(files), "files,", len(mapping), "UUIDs replaced")


main()
