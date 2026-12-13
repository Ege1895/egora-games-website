#!/usr/bin/env bash
# Egoractive antrenör sunumunu günceller.
#
#   scripts/update-egoractive-sunum.sh            → sadece kopyalar, SHA-256 yazar
#   scripts/update-egoractive-sunum.sh --deploy   → kopyalar ve Worker'ı yayına alır
#
# Sunum herkese açık repoya girmez: workers/egoractive-sunum/private/ git'te yok sayılır
# ve dosya Worker'ın içine gömülerek yalnızca anahtarlı linkle sunulur.
# Kaynak dosya başka bir repoda üretiliyor (docs/sunum/build.py); burada sadece
# çıktı bayt bayt kopyalanır, içeriğine dokunulmaz.
set -euo pipefail

SOURCE="${EGORACTIVE_SUNUM_SOURCE:-/Users/egmel/Workspace/egoractive/docs/sunum/egoractive_antrenor_sunumu.html}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKER_DIR="$REPO_ROOT/workers/egoractive-sunum"
TARGET="$WORKER_DIR/private/antrenor.html"

if [[ ! -f "$SOURCE" ]]; then
  echo "Kaynak dosya bulunamadı: $SOURCE" >&2
  exit 1
fi

mkdir -p "$(dirname "$TARGET")"
cp "$SOURCE" "$TARGET"

SOURCE_SHA="$(shasum -a 256 "$SOURCE" | cut -d' ' -f1)"
TARGET_SHA="$(shasum -a 256 "$TARGET" | cut -d' ' -f1)"

if [[ "$SOURCE_SHA" != "$TARGET_SHA" ]]; then
  echo "Kopya kaynakla aynı değil! kaynak=$SOURCE_SHA hedef=$TARGET_SHA" >&2
  exit 1
fi

# Worker'a gömülen sıkıştırılmış kopya (-n: zaman damgası yok, içerik aynıysa çıktı da aynı).
gzip -9 -n -c "$TARGET" > "$TARGET.gz"
if [[ "$(gunzip -c "$TARGET.gz" | shasum -a 256 | cut -d' ' -f1)" != "$SOURCE_SHA" ]]; then
  echo "gzip kopyası kaynakla aynı değil!" >&2
  exit 1
fi

echo "Kopyalandı : $TARGET"
echo "gzip       : $(wc -c < "$TARGET.gz" | tr -d ' ') bayt"
echo "Boyut      : $(wc -c < "$TARGET" | tr -d ' ') bayt"
echo "SHA-256    : $TARGET_SHA"

if [[ "${1:-}" == "--deploy" ]]; then
  (cd "$WORKER_DIR" && npm install --silent && npx wrangler deploy)
  echo "Yayında. Kontrol: curl -s 'https://egoragames.com/games/egoractive/antrenor?t=<anahtar>' | shasum -a 256"
else
  echo "Yayına almak için: scripts/update-egoractive-sunum.sh --deploy"
fi
