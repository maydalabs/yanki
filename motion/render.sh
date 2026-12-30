#!/bin/bash
set -euo pipefail
umask 077
dest=${1:-.}
mkdir -p "$dest"
df -k "$dest" |tail -1
exe=$(mktemp "$dest/Yanki.XXXXXX")
trap 'unlink "$exe"' EXIT
clang -Wall -O2 -framework CoreFoundation -framework CoreText -framework CoreGraphics "$(dirname "$0")/Yanki.c" -o "$exe"
raw=(-nostdin -loglevel error -f rawvideo -pix_fmt rgba -video_size 1280x720 -framerate 24 -i -)
if [ "${2:-}" = proof ]; then
 "$exe" 0.42 1.8 3.95 5.75 7.55 8.4 9.77 11.28 12.01 13.34 14.97 18.91 | ffmpeg "${raw[@]}" -vf 'scale=464:261,tile=3x4' -frames:v 1 -q:v 2 -y "$dest/proof.jpg"
else
 "$exe" | ffmpeg "${raw[@]}" -vf 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p' -c:v libx264 -preset veryfast -threads 3 -crf 16 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -an -movflags +faststart -map_metadata -1 -metadata title="Yankı" -n "$dest/visual.mp4"
 ffmpeg -nostdin -v error -i "$dest/visual.mp4" -vf "select='eq(n,9)+eq(n,49)+eq(n,95)+eq(n,138)+eq(n,181)+eq(n,201)+eq(n,234)+eq(n,271)+eq(n,288)+eq(n,320)+eq(n,359)+eq(n,454)',scale=464:261,tile=3x4" -frames:v 1 -q:v 2 -n "$dest/contact.jpg"
fi
