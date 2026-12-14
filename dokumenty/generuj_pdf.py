"""Regulaminy Lipiany 2027: PDF-y z plików TXT w jednolitym układzie.

Każdy regulamin ma źródło w dokumenty/regulaminy-2027/*.txt. Pierwsza niepusta
linia to tytuł, linia pisana w całości wielkimi literami to nagłówek części,
pozostałe linie to akapity. Układ (A4, DejaVu Sans, marginesy, numer strony)
jest taki sam jak w regulaminach uzgodnionych 9.12.2026.

Użycie (z katalogu głównego projektu):
  python dokumenty/generuj_pdf.py               wszystkie regulaminy, zgoda opiekuna i plik zbiorczy
  python dokumenty/generuj_pdf.py 02 06 08      wybrane regulaminy i plik zbiorczy
  python dokumenty/generuj_pdf.py zgoda         formularz zgody opiekuna (biegi dzieci) i plik zbiorczy
  python dokumenty/generuj_pdf.py --txt ŹRÓDŁO.txt WYNIK.pdf
                                                dowolny dokument tekstowy w tym samym układzie

Wymaga: reportlab, pypdf oraz czcionek DejaVu Sans (pakiet fonts-dejavu albo
matplotlib; inny katalog wskaż zmienną DEJAVU_FONT_DIR).
"""
import os
import sys
from xml.sax.saxutils import escape

from pypdf import PdfWriter
from reportlab.lib.colors import Color
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = os.path.join(ROOT, 'dokumenty', 'regulaminy-2027')
OUTPUT = os.path.join(ROOT, 'public', 'assets', 'pdf', 'regulaminy-2027')
AUTHOR = 'Triathlon Lipiany'

# Numer, plik źródłowy (bez .txt, jest też tytułem PDF), nazwa pliku na stronie
# i zakładka w pliku zbiorczym.
DOCUMENTS = [
    ('01', '01_Triathlon_Olimpijka_2027', 'regulamin-2027-olimpijka.pdf', 'Triathlon Lipiany — olimpijka'),
    ('02', '02_Triathlon_Sprint_2027', 'regulamin-2027-sprint.pdf', 'Triathlon Lipiany — sprint 4:18:4'),
    ('03', '03_Sztafety_Sprint_2027', 'regulamin-2027-sztafeta-sprint.pdf', 'Sztafety — sprint'),
    ('04', '04_Sztafety_Olimpijka_2027', 'regulamin-2027-sztafeta-olimpijska.pdf', 'Sztafety — olimpijka'),
    ('05', '05_Triathlon_Dzieci_2027', 'regulamin-2027-triathlon-dzieci.pdf', 'Triathlon dzieci i młodzieży'),
    ('06', '06_Open_Water_2027', 'regulamin-2027-open-water.pdf', 'Wądół Open Water'),
    ('07', '07_Bieg_nad_Wadolem_2027', 'regulamin-2027-bieg-nad-wadolem.pdf', 'Bieg nad Wądołem'),
    ('08', '08_Biegi_Dzieci_Lipiany_2027', 'regulamin-2027-biegi-dzieci.pdf', 'Biegi Dzieci Lipiany'),
]
COMBINED = ('Regulaminy_Lipiany_2027', 'regulaminy-2027-komplet.pdf')
CONSENT = ('Zgoda_opiekuna_Biegi_Dzieci_Lipiany_2027', 'zgoda-opiekuna-biegi-dzieci-2027.pdf')


def font_dir():
    candidates = [os.environ.get('DEJAVU_FONT_DIR')]
    try:
        import matplotlib
        candidates.append(os.path.join(os.path.dirname(matplotlib.__file__), 'mpl-data', 'fonts', 'ttf'))
    except ImportError:
        pass
    candidates += ['/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu', 'C:/Windows/Fonts']
    for folder in candidates:
        if folder and all(os.path.isfile(os.path.join(folder, name)) for name in ('DejaVuSans.ttf', 'DejaVuSans-Bold.ttf')):
            return folder
    sys.exit('Nie znaleziono czcionek DejaVu Sans. Zainstaluj fonts-dejavu lub matplotlib albo ustaw DEJAVU_FONT_DIR.')


FONTS = font_dir()
pdfmetrics.registerFont(TTFont('DejaVuSans', os.path.join(FONTS, 'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('DejaVuSans-Bold', os.path.join(FONTS, 'DejaVuSans-Bold.ttf')))
pdfmetrics.registerFontFamily('DejaVuSans', normal='DejaVuSans', bold='DejaVuSans-Bold', italic='DejaVuSans', boldItalic='DejaVuSans-Bold')

TITLE = ParagraphStyle('title', fontName='DejaVuSans-Bold', fontSize=17, leading=22, spaceAfter=15)
HEAD = ParagraphStyle('head', fontName='DejaVuSans-Bold', fontSize=11, leading=15, spaceBefore=10, spaceAfter=7, keepWithNext=1)
BODY = ParagraphStyle('body', fontName='DejaVuSans', fontSize=9.4, leading=13.7, spaceAfter=7)
GREY = Color(101 / 255, 112 / 255, 120 / 255)


def page_number(canvas, doc):
    canvas.setFillColor(GREY)
    canvas.setFont('DejaVuSans', 8)
    canvas.drawRightString(553, 25, str(doc.page))


def document(dst, title, on_page=page_number, top=35, bottom=42):
    doc = BaseDocTemplate(dst, pagesize=A4, title=title, author=AUTHOR,
                          leftMargin=42, rightMargin=42, topMargin=top, bottomMargin=bottom)
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='body')
    doc.addPageTemplates([PageTemplate(id='page', frames=[frame], onPage=on_page)])
    return doc


def build_text(src, dst, title):
    with open(src, encoding='utf-8') as file:
        lines = [line.strip() for line in file.read().splitlines()]
    lines = [line for line in lines if line]
    story = []
    for index, line in enumerate(lines):
        style = TITLE if index == 0 else HEAD if line.isupper() else BODY
        story.append(Paragraph(escape(line), style))
    document(dst, title).build(story)


# Jednostronicowy formularz do zapisów na miejscu. Treść zgodna z częściami VI,
# IX i X regulaminu biegów dzieci (08_Biegi_Dzieci_Lipiany_2027.txt).
def build_consent(dst, title):
    small = ParagraphStyle('small', parent=BODY, fontSize=8.2, leading=11.2, spaceAfter=4)
    label = ParagraphStyle('label', parent=BODY, fontSize=8.6, leading=11, spaceAfter=0)
    lead = ParagraphStyle('lead', parent=BODY, spaceAfter=4)
    head = ParagraphStyle('consent-head', parent=HEAD, spaceBefore=6, spaceAfter=4)
    box = '<font name="DejaVuSans" size="13">\u2610</font>'

    # Szerokość ramki bez wewnętrznych marginesów: 595,28 − 2 × 42 − 2 × 6 ≈ 499 pt.
    def fields(rows, widths=(215, 284)):
        table = Table([[Paragraph(escape(name), label), ''] for name in rows], colWidths=widths, rowHeights=27)
        table.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
            ('LINEBELOW', (1, 0), (1, -1), 0.6, GREY),
            ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ]))
        return table

    def check(text, required):
        suffix = ' <b>(wymagane)</b>' if required else ' (dobrowolne)'
        table = Table([[Paragraph(box, BODY), Paragraph(escape(text) + suffix, small)]], colWidths=(20, 479))
        table.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0),
                                   ('RIGHTPADDING', (0, 0), (-1, -1), 0), ('TOPPADDING', (0, 0), (-1, -1), 1),
                                   ('BOTTOMPADDING', (0, 0), (-1, -1), 5)]))
        return table

    story = [
        Paragraph('ZGODA RODZICA LUB OPIEKUNA PRAWNEGO', TITLE),
        Paragraph('<b>Biegi Dzieci Lipiany 2027</b> • sobota, 12 czerwca 2027 r. • udział bezpłatny', lead),
        Paragraph('Formularz do zapisu na miejscu: punkt na terenie festynu przy MGOK, ul. Okrzei 1, Lipiany, godz. 15:00–16:30, w miarę wolnych miejsc. Wypełnia rodzic lub opiekun prawny dziecka.', small),
        Paragraph('DANE ZGŁOSZENIA', head),
        fields(['Imię i nazwisko dziecka', 'Rok urodzenia dziecka', 'Imię i nazwisko rodzica lub opiekuna prawnego', 'Numer telefonu', 'Adres e-mail']),
        Paragraph('OŚWIADCZENIA', head),
        check('Akceptuję Regulamin Biegów Dzieci Lipiany 2027.', True),
        check('Jako rodzic lub opiekun prawny wyrażam zgodę na udział dziecka w Biegach Dzieci Lipiany 2027. Przez cały czas wydarzenia przy dziecku będzie obecna na terenie imprezy osoba wskazana w tym formularzu.', True),
        Paragraph('UPOWAŻNIENIE (WYPEŁNIJ, JEŚLI DOTYCZY)', head),
        Paragraph('Upoważniam wskazaną poniżej osobę pełnoletnią do opieki nad dzieckiem podczas wydarzenia i do odbioru dziecka za metą.', small),
        fields(['Imię i nazwisko osoby upoważnionej', 'Numer telefonu osoby upoważnionej']),
        Paragraph('ZGODY DOBROWOLNE', head),
        Paragraph('Zgody są osobne i nieobowiązkowe. Brak zgody nie wpływa na udział dziecka w biegu. Każdą zgodę można wycofać w dowolnym momencie, pisząc na info@triathlon-lipiany.pl.', small),
        check('Wyrażam zgodę na nieodpłatne wykorzystanie wizerunku dziecka utrwalonego podczas Biegów Dzieci Lipiany 2027 (zdjęcia i nagrania) na stronie www.triathlon-lipiany.pl, w profilach wydarzenia w mediach społecznościowych oraz w materiałach informacyjnych i promocyjnych Sportowego Weekendu w Lipianach, do czasu wycofania zgody.', False),
        check('Wyrażam zgodę na otrzymywanie od organizatora informacji o jego wydarzeniach sportowych na podany adres e-mail i numer telefonu.', False),
        Paragraph('INFORMACJA O DANYCH OSOBOWYCH', head),
        Paragraph('Administratorem danych jest Stowarzyszenie Epidemia Sportu, ul. Barlinecka 3J, 74-240 Lipiany (info@triathlon-lipiany.pl). Dane z formularza wykorzystujemy do przyjęcia zgłoszenia, kontaktu z opiekunem i przeprowadzenia biegów, a dane objęte zgodą — w zakresie udzielonej zgody. Rok urodzenia służy wyłącznie organizacji startów. Szczegóły, w tym okresy przechowywania danych i prawa osób, których dane dotyczą, określa część X regulaminu.', small),
        Spacer(1, 10),
        fields(['Data', 'Czytelny podpis rodzica lub opiekuna prawnego']),
        Spacer(1, 8),
        Paragraph('Wypełnia obsługa: numer startowy ____________    oznaczenie opiekuna wydane \u2610', small),
    ]

    def footer(canvas, doc):
        canvas.setFillColor(GREY)
        canvas.setFont('DejaVuSans', 7.5)
        canvas.drawString(42, 25, 'Organizator: Stowarzyszenie Epidemia Sportu, ul. Barlinecka 3J, 74-240 Lipiany • info@triathlon-lipiany.pl')

    doc = document(dst, title, on_page=footer, top=32, bottom=40)
    doc.build(story)
    pages = doc.page
    if pages != 1:
        sys.exit(f'Formularz zgody ma {pages} strony — skróć treść, ma się zmieścić na jednej stronie.')


def build_combined():
    writer = PdfWriter()
    for _, _, filename, bookmark in DOCUMENTS:
        writer.append(os.path.join(OUTPUT, filename), outline_item=bookmark)
    writer.add_metadata({'/Title': COMBINED[0], '/Author': AUTHOR})
    with open(os.path.join(OUTPUT, COMBINED[1]), 'wb') as file:
        writer.write(file)


def main(args):
    if args[:1] == ['--txt']:
        src, dst = args[1], args[2]
        build_text(src, dst, os.path.splitext(os.path.basename(dst))[0])
        return
    numbers = {document[0] for document in DOCUMENTS}
    wanted = set(args) or numbers | {'zgoda'}
    unknown = wanted - numbers - {'zgoda'}
    if unknown:
        sys.exit(f'Nieznane dokumenty: {", ".join(sorted(unknown))}')
    for number, name, filename, _ in DOCUMENTS:
        if number in wanted:
            build_text(os.path.join(SOURCES, f'{name}.txt'), os.path.join(OUTPUT, filename), name)
            print('PDF:', filename)
    if 'zgoda' in wanted:
        build_consent(os.path.join(OUTPUT, CONSENT[1]), CONSENT[0])
        print('PDF:', CONSENT[1])
    build_combined()
    print('PDF:', COMBINED[1])


if __name__ == '__main__':
    main(sys.argv[1:])
