"""Mniejsze wersje zdjęć i logo dla szybszego wczytywania strony (PageSpeed).

Uruchom po dodaniu lub podmianie zdjęcia z listy poniżej:
    python optimize-images.py

Oryginały zostają bez zmian. Skrypt zapisuje pomniejszone kopie WebP
w public/assets/img/opt/ (skrót treści w nazwie, więc przeglądarka może je
trzymać w pamięci podręcznej rok) oraz listę wariantów w src/image-variants.json,
z której korzysta src/images.ts (atrybut srcset). Przeglądarka sama wybiera
wariant dopasowany do ekranu.
"""
import hashlib
import io
import json
import os

from PIL import Image, ImageCms, ImageOps

ROOT = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(ROOT, 'public')
OUT = '/assets/img/opt'

# Zdjęcia: warianty o podanej szerokości (deskryptor „w”).
PHOTOS = [
    '/assets/img/home-hero-triathlon.webp',
    '/assets/img/home-hero-panorama.webp',
    '/assets/img/home-triathlon-clean.webp',
    '/assets/img/home-open-water-clean.webp',
    '/assets/img/home-bieg-clean.webp',
    '/assets/img/tresc/289594026_567886484706034_4173012077054302764_n.jpg',
    '/assets/img/tresc/290691924_571654034329279_7826286303397459888_n.jpg',
    '/assets/img/weekend-program.jpg',
    '/assets/img/weekend-spectators.jpg',
    '/assets/img/tresc/biegi-dzieci-wspolny-finisz.jpg',
    '/assets/img/tresc/biegi-dzieci-medale.jpg',
    '/assets/img/tresc/sprint-debiutant.jpg',
]
PHOTO_WIDTHS = [480, 800, 1200, 1600]

# Logo: warianty mieszczące się w polu, w którym logo jest wyświetlane, dla
# gęstości ekranu 1x, 2x i 3x (deskryptor „x”). Logo partnerów ma pole najwyżej
# 144 × 44 px, logo strony w nagłówku najwyżej 45 px wysokości.
PARTNER_BOX = (144, 44)
LOGOS = [
    ('/assets/img/partner-bpi.jpg', PARTNER_BOX),
    ('/assets/img/partner-tricarbon.jpg', PARTNER_BOX),
    ('/assets/img/partner-bar-rab.jpg', PARTNER_BOX),
    ('/assets/img/partner-cjs-tlumaczenia.png', PARTNER_BOX),
    ('/assets/img/partner-pomorze-zachodnie.jpg', PARTNER_BOX),
    ('/assets/img/partner-powiat-pyrzycki.jpg', PARTNER_BOX),
    ('/assets/img/partner-barlinek24.jpg', PARTNER_BOX),
    ('/assets/img/logo.webp', (110, 45)),
]


def load(url):
    image = Image.open(os.path.join(PUBLIC, url.lstrip('/')))
    image = ImageOps.exif_transpose(image)
    icc = image.info.get('icc_profile')
    if image.mode == 'CMYK':
        # Logo do druku (np. BPI: CMYK z profilem ISO Coated v2 o wadze 1,8 MB).
        # Przeglądarka i tak pokazuje je w sRGB, więc przeliczamy tak samo.
        source = ImageCms.ImageCmsProfile(io.BytesIO(icc)) if icc else ImageCms.createProfile('sRGB')
        image = ImageCms.profileToProfile(image, source, ImageCms.createProfile('sRGB'), outputMode='RGB')
        icc = None
    if image.mode not in ('RGB', 'RGBA'):
        image = image.convert('RGBA' if 'transparency' in image.info or image.mode in ('LA', 'PA') else 'RGB')
    return image, icc


def save(image, icc, url, label, quality):
    base = os.path.splitext(os.path.basename(url))[0]
    options = {'quality': quality, 'method': 6}
    if icc:
        options['icc_profile'] = icc
    tmp = os.path.join(PUBLIC, OUT.lstrip('/'), f'_{base}.tmp.webp')
    image.save(tmp, 'WEBP', **options)
    digest = hashlib.sha1(open(tmp, 'rb').read()).hexdigest()[:8]
    name = f'{base}-{label}-{digest}.webp'
    os.replace(tmp, os.path.join(PUBLIC, OUT.lstrip('/'), name))
    return f'{OUT}/{name}'


def main():
    os.makedirs(os.path.join(PUBLIC, OUT.lstrip('/')), exist_ok=True)
    old = set(os.listdir(os.path.join(PUBLIC, OUT.lstrip('/'))))
    table, made = {}, set()
    for url in PHOTOS:
        image, icc = load(url)
        width, height = image.size
        entries = []
        for target in PHOTO_WIDTHS:
            if target >= width:
                continue
            small = image.resize((target, round(height * target / width)), Image.LANCZOS)
            out = save(small, icc, url, f'{target}w', 78)
            entries.append([out, f'{target}w'])
            made.add(os.path.basename(out))
        entries.append([url, f'{width}w'])
        table[url] = entries
    for url, box in LOGOS:
        image, icc = load(url)
        width, height = image.size
        entries = []
        for density in (1, 2, 3):
            scale = min(box[0] * density / width, box[1] * density / height)
            if scale >= 1:
                # Oryginał jest już wystarczająco mały dla tej gęstości ekranu.
                entries.append([url, f'{density}x'])
                break
            small = image.resize((max(1, round(width * scale)), max(1, round(height * scale))), Image.LANCZOS)
            out = save(small, icc, url, f'{density}x', 90)
            entries.append([out, f'{density}x'])
            made.add(os.path.basename(out))
        table[url] = entries
    for name in old - made:
        os.remove(os.path.join(PUBLIC, OUT.lstrip('/'), name))
    with open(os.path.join(ROOT, 'src', 'image-variants.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(table, f, ensure_ascii=False, indent=1)
        f.write('\n')
    before = sum(os.path.getsize(os.path.join(PUBLIC, u.lstrip('/'))) for u in PHOTOS + [url for url, _ in LOGOS])
    after = sum(os.path.getsize(os.path.join(PUBLIC, OUT.lstrip('/'), n)) for n in made)
    print(f'{len(made)} wariantów, {after // 1024} KB (oryginały: {before // 1024} KB)')


if __name__ == '__main__':
    main()
