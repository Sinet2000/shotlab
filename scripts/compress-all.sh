#!/usr/bin/env bash
set -euo pipefail

# Root folder containing subfolders like 3D, ai, common, reels, tik-tok
ROOT_DIR="public/videos"

# Extensions to compress (adjust as needed)
EXTS=("mp4" "mov" "mkv" "avi" "webm")

echo "🔍 Scanning $ROOT_DIR for video files..."

for ext in "${EXTS[@]}"; do
  # Find files with the given extension
  while IFS= read -r file; do
    [ -z "$file" ] && continue

    # Strip extension & rebuild output path (always mp4)
    dir="$(dirname "$file")"
    base="$(basename "${file%.*}")"
    out="$dir/${base}-compressed.mp4"

    echo "🎬 Compressing: $file"
    ffmpeg -y -i "$file" \
      -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p \
      -movflags +faststart \
      -c:a aac -b:a 128k \
      "$out"

    echo "✅ Output: $out"
  done < <(find "$ROOT_DIR" -type f -iname "*.$ext")
done

echo "✅ All matching videos processed."
