#!/bin/zsh
# Save your open FigCraft documents, then quit FigCraft before launching this file.
# This launches a NEW process with the documented local control channel enabled.
set -eu
project_root="$(cd -- "$(dirname -- "$0")/../.." && pwd)"
exec /Applications/FigCraft.app/Contents/MacOS/FigCraft \
  --control 7979 \
  --automation-read-root "$project_root" \
  --automation-write-root "$project_root" \
  "$project_root/design-system/dataviz-ui.figcraft"
