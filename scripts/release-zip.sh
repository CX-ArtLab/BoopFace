#!/usr/bin/env bash
# Pack what npm published into boopface-<version>.zip, unpacking to an
# boopface folder, and attach it to the GitHub Release of that tag.
# Pass --no-upload to only build the zip.
set -euo pipefail
tag="$1"
version="${tag#v}"
work="$(mktemp -d)"
# The zip holds exactly what npm published (the shrunk files), so pack it from the registry.
for attempt in 1 2 3 4 5 6; do
  npm pack "boopface@$version" --silent --pack-destination "$work" >/dev/null 2>&1 && break
  [ "$attempt" = 6 ] && { echo "boopface@$version is not on npm yet" >&2; exit 1; }
  sleep 20
done
tar -xzf "$work/boopface-$version.tgz" -C "$work"
mv "$work/package" "$work/boopface"
zip_file="$PWD/boopface-$version.zip"
rm -f "$zip_file"
(cd "$work" && python3 -m zipfile -c "$zip_file" boopface)
rm -rf "$work"
if [ "${2:-}" != "--no-upload" ]; then gh release upload "$tag" "$zip_file" --clobber; fi
echo "$zip_file"
