"""Build the public offline editor at the URL used by Help and both PDFs."""

import argparse
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from zipfile import BadZipFile, ZipFile, ZipInfo, ZIP_DEFLATED
import zlib

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "vizdata.zip"

# Include new editor modules and teaching materials before their first commit.
# Other local files, in particular saved projects, stay out until added to Git.
PREVIEW = (
    "js/*.js", "css/*.css", "tests/*.test.mjs", "assets/webfonts/*.woff2",
    "Examples/README.md", "Examples/[0-9][0-9] */*.csv", "CSV/practice/??-practice-??.csv",
    "gen-help-pdf.cjs", "help/index.html", "help/*.js", "help/*.css", "help/pdf-links.py",
    "help/images/*.png", "help/pdf/Vizdata-??.pdf", "help/pdf/Vizdata-??.js",
)


def git_files(*args):
    data = subprocess.check_output(["git", "ls-files", "-z", *args], cwd=ROOT)
    return set(data.decode("utf-8").split("\0")) - {""}


def sources():
    names = git_files("--cached", "--", "vizdata/")
    names.update(git_files("--others", "--exclude-standard", "--",
                           *(":(glob)vizdata/" + pattern for pattern in PREVIEW)))
    files = {}
    for name in sorted(names):
        path = ROOT / name
        if name.startswith("vizdata/Norms/") or path.name in (".DS_Store", "Thumbs.db", "Desktop.ini"):
            continue
        if not path.exists():  # Local deletion before git add.
            continue
        if not path.is_file() or path.resolve() != path or not name.startswith("vizdata/"):
            raise ValueError(f"Unsafe distribution path: {name}")
        files[name] = path

    required = {"index.html", "LICENSE", "js/editor.js", "help/index.html", "help/topics.js",
                "help/help.js", "help/examples.js"}
    for lang in ("ru", "en"):
        required.update(f"help/pdf/Vizdata-{lang.upper()}.{ext}" for ext in ("pdf", "js"))
        required.update(f"CSV/practice/{lang}-practice-{i:02}.csv" for i in range(1, 7))
    missing = sorted("vizdata/" + name for name in required if "vizdata/" + name not in files)
    if missing:
        raise ValueError("Missing required files: " + ", ".join(missing))
    return files


def distribution_bytes(path):
    data = path.read_bytes()
    # Existing Windows checkouts can still contain CRLF after adding .gitattributes.
    return data.replace(b"\r\n", b"\n") if path.suffix == ".command" else data


def verify(archive, files, *, checkout=False):
    with ZipFile(archive) as package:
        names = package.namelist()
        if len(set(names)) != len(names):
            raise ValueError("Duplicate ZIP entries")
        changed = sorted(set(names).symmetric_difference(files))
        if changed:
            raise ValueError("ZIP file list differs: " + ", ".join(changed))
        for name, path in files.items():
            stored, current = package.read(name), distribution_bytes(path)
            if path.suffix == ".command" and b"\r" in stored:
                raise ValueError(f"macOS launcher must use LF line endings: {name}")
            if stored == current:
                continue
            # A Git checkout may have translated line endings on another OS.
            if checkout and b"\0" not in stored and b"\0" not in current:
                if stored.replace(b"\r\n", b"\n") == current.replace(b"\r\n", b"\n"):
                    continue
            raise ValueError(f"ZIP contents differ: {name}")


def build(files):
    with tempfile.NamedTemporaryFile(dir=ROOT, prefix=".vizdata-", suffix=".tmp", delete=False) as tmp:
        target = Path(tmp.name)
    try:
        with ZipFile(target, "w") as package:
            for name, path in files.items():
                entry = ZipInfo.from_file(path, name)
                entry.create_system = 3
                entry.external_attr = (0o100755 if path.suffix == ".command" else 0o100644) << 16
                package.writestr(entry, distribution_bytes(path), compress_type=ZIP_DEFLATED, compresslevel=7)
        verify(target, sources())
        target.chmod(0o644)
        os.replace(target, ARCHIVE)
    finally:
        target.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check the ZIP without changing it")
    args = parser.parse_args()
    files = sources()
    if args.check:
        verify(ARCHIVE, files, checkout=True)
    else:
        build(files)
    print(f"{ARCHIVE.name} OK ({len(files)} files, {ARCHIVE.stat().st_size:,} bytes)")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, BadZipFile, zlib.error, subprocess.CalledProcessError) as error:
        sys.exit(f"vizdata.zip: {error}\nRebuild with: python scripts/build-vizdata-zip.py")
