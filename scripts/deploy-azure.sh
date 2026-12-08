#!/usr/bin/env bash
# Publica o site no Azure Storage (site estático), conta matheusestrela em Chile Central (a região permitida mais perto do Brasil).
# Uso: npm run deploy   (precisa do Azure CLI logado: az login)
#
# O envio usa o seu login do Azure (Microsoft Entra), não a chave da conta: a chave fica desligada
# no Storage, e a sua conta tem só a permissão "Storage Blob Data Contributor" nele (escrever arquivos).
#
# O Storage não comprime nada sozinho, então os arquivos de texto (HTML, JS, CSS, SVG)
# sobem já em gzip, com Content-Encoding: gzip. O JS cai de ~260 KB para ~82 KB.
set -euo pipefail

ACCOUNT="${AZURE_STORAGE_ACCOUNT:-matheusestrela}"
SITE_HOST=matheusestrela.dev
# chave pública do IndexNow: o arquivo public/<chave>.txt prova aos buscadores que o site é seu
INDEXNOW_KEY=325b216a4a7fb29164bf49b9d1eebe86
cd "$(dirname "$0")/.."

npm run build

# cópia do build com os textos comprimidos (mesmo nome de arquivo)
STAGE=.deploy
rm -rf "$STAGE" && cp -r dist "$STAGE"
find "$STAGE" -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.svg' -o -name '*.json' \) -print0 |
while IFS= read -r -d '' f; do gzip -9 -n -c "$f" > "$f.gz" && mv "$f.gz" "$f"; done

up() { # padrão de arquivos, Cache-Control, [Content-Type], [Content-Encoding]
  # com Content-Encoding o CLI não adivinha mais o tipo: por isso ele vai explícito
  az storage blob upload-batch --account-name "$ACCOUNT" --auth-mode login --only-show-errors \
    -d '$web' -s "$STAGE" --overwrite --pattern "$1" --content-cache-control "$2" \
    ${3:+--content-type "$3"} ${4:+--content-encoding "$4"} >/dev/null
}

echo "Enviando para $ACCOUNT..."
# JS e CSS têm hash no nome: cache eterno. Vão primeiro, para o HTML novo nunca apontar para um arquivo que ainda não subiu.
IMMUTABLE='public, max-age=31536000, immutable'
MONTH='public, max-age=2592000'
up 'static/*.js' "$IMMUTABLE" 'text/javascript; charset=utf-8' gzip
up 'static/*.css' "$IMMUTABLE" 'text/css; charset=utf-8' gzip
up 'icons/*.svg' "$MONTH" 'image/svg+xml' gzip
up 'favicon.svg' "$MONTH" 'image/svg+xml' gzip
# fontes (woff2 já vem comprimido)
up 'static/*.woff2' "$IMMUTABLE" 'font/woff2'
# fotos (webp/jpg) e PDF já são comprimidos: sobem como estão, com o tipo adivinhado pela extensão
for p in 'fotos/*' 'certificados/*' 'icons/*.webp' 'icons/*.png' 'share*.jpg' '*.txt' 'sitemap.xml'; do
  up "$p" "$MONTH"
done
# o HTML sempre revalida, então a versão nova aparece na hora
up '*.html' 'no-cache' 'text/html; charset=utf-8' gzip

# apaga JS, CSS e fontes de builds antigos que não existem mais em dist/static
az storage blob list --account-name "$ACCOUNT" --auth-mode login --only-show-errors -c '$web' --prefix static/ --query '[].name' -o tsv |
while read -r blob; do
  if [ -n "$blob" ] && [ ! -f "dist/$blob" ]; then
    az storage blob delete --account-name "$ACCOUNT" --auth-mode login --only-show-errors -c '$web' -n "$blob" >/dev/null
    echo "removido: $blob"
  fi
done

# avisa os buscadores do IndexNow (Bing, Yandex e os que usam o Bing, como DuckDuckGo e Ecosia)
# que as páginas mudaram. O Google não usa IndexNow: para ele vale o sitemap no Search Console.
curl -s -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"$SITE_HOST\",\"key\":\"$INDEXNOW_KEY\",\"keyLocation\":\"https://$SITE_HOST/$INDEXNOW_KEY.txt\",\"urlList\":[\"https://$SITE_HOST/\",\"https://$SITE_HOST/en/\"]}" || true

rm -rf "$STAGE"
echo "Pronto: $(az storage account show -n "$ACCOUNT" --query primaryEndpoints.web -o tsv)"
