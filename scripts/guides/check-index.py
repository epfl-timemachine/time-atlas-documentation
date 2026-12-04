import re
import sys
from pathlib import Path

guides = Path(__file__).resolve().parent.parent.parent / "docs" / "guides"
folders = {p.parent.name for p in guides.glob("*/README.md")}
linked = set(re.findall(r"\]\(([\w-]+)/README\.md\)", (guides / "README.md").read_text()))
for name in sorted(folders - linked):
    print(f"docs/guides/README.md does not link the guide {name}")
for name in sorted(linked - folders):
    print(f"docs/guides/README.md links {name}, which has no README.md")
sys.exit(1 if folders != linked else 0)
