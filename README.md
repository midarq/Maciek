# Triathlon Lipiany 2027

Strona zawodów w React, TypeScript i Vite, w wersji polskiej i niemieckiej.

## Uruchomienie

Wymagany Node.js 20.19 lub nowszy.

```bash
npm ci
npm run dev
```

Lokalny podgląd pokazuje robocze treści edycji 2027 z niebieskim komunikatem.
Zawiera propozycje z przekazanej instrukcji, których organizator jeszcze nie
potwierdził. Aby zobaczyć wersję bez roboczych danych:

```bash
VITE_REVIEW_CONTENT=false npm run dev
```

Zwykły build nie włącza podglądu roboczego. `VITE_REVIEW_CONTENT=true` służy
wyłącznie do przygotowania osobnego builda do przeglądu.

## Build

```bash
npm run build
npm run preview
```

Wynik znajduje się w `dist/`. Po buildzie aplikacji `prerender.mjs` tworzy dla
każdej podstrony (PL i DE) osobny plik `<adres>/index.html` z pełnymi metadanymi
z `src/seo.ts`, a także `404.html` i `sitemap.xml`. Build zatrzymuje się, jeśli
tytuł lub opis ma złą długość, powtarza się albo brakuje obrazka podglądu.

Po wgraniu zmian w metadanych odśwież podgląd linku w Messengerze/Facebooku:
https://developers.facebook.com/tools/debug/ (wklej adres → „Scrape Again”).
Dane strukturalne można sprawdzić w https://search.google.com/test/rich-results.

## GitHub Pages

Workflow `.github/workflows/deploy.yml` publikuje stronę po zmianach na gałęzi
`main`. GitHub Pages jest podglądem roboczym dla organizatora i ma włączone
`VITE_REVIEW_CONTENT=true`: pokazuje propozycje oraz projekty regulaminów z oznaczeniem
wersji roboczej. W ustawieniach repozytorium jako źródło Pages wybierz **GitHub Actions**.
Adres i ścieżka strony są pobierane z konfiguracji Pages.

Przykład lokalnego builda dla tego repozytorium:

```bash
VITE_BASE_PATH=/Maciek/ VITE_SITE_URL=https://midarq.github.io/Maciek VITE_STATIC_HOSTING=true VITE_REVIEW_CONTENT=true npm run build:pages
VITE_BASE_PATH=/Maciek/ npm run preview
```

`prepare-pages.mjs` oznacza pliki podstron jako `noindex`, podmienia w nich adres
strony i dodaje pliki wejściowe dla starych adresów (Pages nie ma przekierowań serwera).
GitHub Pages obsługuje pliki statyczne: formularz kontaktowy pozwala otworzyć
przygotowaną wiadomość w programie pocztowym. Na hostingu z PHP dostępny jest
endpoint `public/kontakt/wyslij.php`, wymagający działającego `mail()`.

## Zasady treści

- Nie wymyślaj cen, limitów, sponsorów, frekwencji, atrakcji, składu pakietów,
  zasad regulaminowych ani linków. Bez prawdziwego adresu przycisk pokazuje
  „Zapisy wkrótce”; nie ma fikcyjnych linków ani pozornych przycisków pobierania.
- Dystanse: Sprint 400 m / 18 km / 4 km, olimpijka 1500 m / 40 km / 10 km,
  Open Water 1000 m i 3000 m, Bieg nad Wądołem ok. 8 km („Bieg ku czci Alexa”,
  bez dopisywania nazwiska ani biografii bez materiałów organizatora).
- Wersja publiczna nie pokazuje znaczników technicznych (brak danych to
  „Szczegóły wkrótce”); podgląd roboczy oznacza je „Do uzupełnienia”.
- `/zapisy` ma dokładnie cztery kafle; linki Foxter otwierają się w tej samej karcie.
- Jeden H1 na podstronę, pola dotykowe co najmniej 44 × 44 px, bez poziomego
  przewijania na telefonie (375, 768 i 1440 px).
- Bez śledzenia, chatbotów, newslettera i wyskakujących okien.

## Edycja

- `src/edition.ts` — termin, konkurencje, dystanse, harmonogram i linki zapisów.
- `src/edition-pages.tsx` — aktualne widoki: harmonogram z filtrem zawodów,
  zakładka „Zawody” (przegląd startów, podstrony zawodów i regulaminy pod wspólnym
  wyborem u góry) oraz strona „Zawodnik i kibic”. Od 19.12.2026 zastępują cztery
  strony programu i osobne strony dla zawodnika, kibica i regulaminów; stare adresy
  przekierowuje `public/.htaccess`.
- `src/details.ts` — dwujęzyczne propozycje treści, wspólne lokalizacje, mapy,
  potwierdzenia danych 2027 i adresy dokumentów.
- `src/rules.tsx` — wspólny wykaz regulaminów i ich robocze szablony.
- `src/rule-facts.ts` — najważniejsze ustalenia z regulaminów 2027 (opłaty,
  limity, warunki udziału) pokazywane pod dokumentami na stronach zawodów.
- `src/kids-runs.ts` — bezpłatne biegi dzieci (sobota, A2), klasyfikacja „Mój
  pierwszy triathlon” w Sprincie (A1) i pytania FAQ. Widok biegów dzieci:
  `src/kids-runs-page.tsx` (`/zawody/biegi-dzieci/`). Link do formularza zapisów
  dzieci wpisz w `kidsRuns.signupUrl`; do tego czasu przyciski pokazują
  „Zapisy wkrótce”.
- `src/legal.ts` — regulamin serwisu i polityka prywatności (PL i DE), widok
  `src/legal-page.tsx` (`/regulamin-serwisu/`, `/polityka-prywatnosci/`).
  Miejsca `{ pending }` widać tylko w podglądzie roboczym; datę obowiązywania
  wpisz w `legalEffectiveDate`.
- `src/partner-offer.ts` — teksty podstrony „Dla partnerów” (PL i DE), zdjęcia
  z podpisami autorów oraz temat wiadomości e-mail. Widok: `src/partner-page.tsx`.
- `src/components.tsx` — nawigacja, stopka i wspólne elementy.
- `src/styles.css` — typografia, układ i kolory.
- `src/data.ts` — dane kontaktowe, partnerzy i tłumaczenia interfejsu.
- `src/urls.ts` — adresy plików i obsługa ścieżki hostingu.
- `src/legacy-redirects.json` — stare adresy (WordPress, edycje 2024–2026) →
  aktualne podstrony, używane przez aplikację (podgląd GitHub Pages) i przez kontrolę
  po wgraniu. Na serwerze przekierowania 301 są w `public/.htaccess`.
- `src/seo.ts` — tytuły i opisy dla Google, podglądy linków (Messenger,
  Facebook: zdjęcia 1200×630 w `public/assets/img/og/`) i dane strukturalne
  schema.org (zawody, organizator, ścieżka nawigacji). Nową podstronę dopisz
  tutaj: z tej listy powstają pliki HTML podstron i mapa strony, a adres bez
  wpisu dostaje na serwerze kod 404 (`public/.htaccess`, `ErrorDocument`).
- `src/motion.tsx` — łagodny fade-in oraz interaktywne tło jezior.
- `src/lakes.ts` — uproszczone obrysy regionalnych jezior; kontury liczy osobny
  wątek przeglądarki (`src/lakes-worker.ts`), żeby nie blokować strony.
- `src/water.ts` — tłumione fale powierzchni i odkształcanie linii tła.
- `public/assets/` — zdjęcia, logotypy, fonty i dokumenty.
- `optimize-images.py` — mniejsze kopie WebP zdjęć i logo (`public/assets/img/opt/`,
  lista w `src/image-variants.json`, atrybut `srcset` przez `src/images.ts`).
  Oryginały zostają bez zmian. Po dodaniu lub podmianie zdjęcia z listy w skrypcie
  uruchom `python optimize-images.py` (wymaga Pillow) i zrób build.

Serwer każe przeglądarkom trzymać zdjęcia, logo i fonty rok (`public/.htaccess`).
Nowe zdjęcie zapisuj więc pod nową nazwą pliku zamiast podmieniać stare pod tą samą.

Stary WordPress został usunięty z serwera 16.12.2026 (kopia plików i bazy jest
u właściciela; sama baza danych zostaje na koncie hostingu). Jego adresy stron i PDF-y
przekierowują na nowe podstrony (`public/.htaccess`, `src/legacy-redirects.json`).
Plik `public/<32 znaki hex>.txt` to klucz IndexNow: przez niego Bing i inne
wyszukiwarki przyjmują zgłoszenia nowych i zmienionych adresów. Plik
`public/google<kod>.html` potwierdza własność strony w Google Search Console:
Google co jakiś czas go sprawdza, więc nie wolno go usuwać.

Statystyki (Google Analytics 4) i piksel Meta: identyfikatory wpisuje się
w `src/tracking.ts` (`ga4`, `metaPixel` oraz `since`, czyli dzień uruchomienia).
Bez nich strona nie pokazuje banera zgód i nie używa cookies. Z nimi działają:
baner zgód po polsku i niemiecku (`src/cookie-consent.tsx`, przycisk „Ustawienia
cookies” w stopce), skrypty ładowane dopiero po zgodzie i tylko na
triathlon-lipiany.pl, opis cookies w polityce prywatności (punkt 6, obowiązuje
od `since`). Kliknięcie linku do Foxtera wysyła do GA4 zdarzenie `zapisz_sie`
(parametry `zawody`, `dystans`, `strona`), a do Meta zdarzenie `Lead`; wejście na
stronę zawodów wysyła do Meta `ViewContent`. Test na własnym komputerze: w konsoli
przeglądarki `localStorage.setItem('tl-test-zgody', '1')`. GA4 działa od 17.12.2026
(`G-RVR1M1DE6W`), piksel Meta od 19.12.2026 (`1715190336881143`, portfolio Triathlon). Dodanie usługi zmienia wersję zgody,
więc baner zapyta wszystkich odwiedzających jeszcze raz.

Brakujące informacje edycji 2027 mają wartość `null` lub pustą listę.
Przed uruchomieniem zapisów należy uzupełnić prawdziwe linki w `src/edition.ts`.
Potwierdzenia tras, lokalizacji, sprzętu i świadczeń są oddzielne w
`confirmations` w `src/details.ts`. Dopóki pozostają `false`, propozycje nie
pojawiają się w zwykłym buildzie. Gotowe, zatwierdzone regulaminy należy
przypisać do `ruleDocuments[].url`; ten sam adres jest używany na podstronach
zawodów, w zakładce regulaminów i w tabeli wszystkich startów. Regulaminy 2027 (PDF,
wersja uzgodniona 9.12.2026) leżą w `public/assets/pdf/regulaminy-2027/`; nowsze
wersje wgrywaj pod tymi samymi nazwami plików, żeby linki się nie zmieniły. Dla
dokumentu z plikiem roboczy szablon nie jest już wyświetlany, a jego dawny adres
prowadzi do wykazu regulaminów. Stare regulaminy z 2026 r. usunięto z serwisu.
Korekty klienta z 11.12.2026 (4 pętle biegu olimpijki i sztafety olimpijskiej,
kontakt w regulaminie biegu) są naniesione w PDF-ach olimpijki, sztafety
olimpijskiej i biegu, w tym samym układzie co pozostałe dokumenty; organizator
powinien nanieść je też w swoich plikach źródłowych.
Zmiany z grudnia 2026 (A1 „Mój pierwszy triathlon”, A2 biegi dzieci, nowy
program soboty) są naniesione w regulaminach Sprintu, Open Water i Biegu nad
Wądołem; doszedł regulamin biegów dzieci, jednostronicowa zgoda opiekuna i
zbiorczy PDF wszystkich regulaminów (`regulaminy-2027-komplet.pdf`).

### Regulaminy w PDF

Źródła tekstowe regulaminów leżą w `dokumenty/regulaminy-2027/` (pierwsza linia
to tytuł, linie wielkimi literami to nagłówki). Generator `dokumenty/generuj_pdf.py`
(Python 3, ReportLab, pypdf, font DejaVu Sans) zapisuje pliki do
`public/assets/pdf/regulaminy-2027/`:

```bash
python dokumenty/generuj_pdf.py            # wszystkie regulaminy i zgoda opiekuna
python dokumenty/generuj_pdf.py 02 08 zgoda # wybrane dokumenty
```

Plik zbiorczy powstaje przy każdym uruchomieniu, więc zawsze odpowiada bieżącym
regulaminom. Jeśli DejaVu Sans nie jest w systemie, wskaż katalog fontu w
zmiennej `DEJAVU_FONT_DIR`.

Fonty są hostowane lokalnie; ich licencje znajdują się w `public/assets/fonts/`.

Tło jezior pozostaje nieruchome podczas przewijania. Kliknięcie lub pojedyncze
dotknięcie tła wywołuje delikatne, wygasające odkształcenie linii. Gest przewijania
nie uruchamia fal. Animacje uwzględniają systemowe ustawienie ograniczonego ruchu.
Obrysy Wądołu, Kościelnego i Chłopa są inspirowane mapami w
[analizie zagrożeń na obszarach wodnych gminy Lipiany z 2025 roku](https://lipiany.pl/wp-content/uploads/2025/07/Analiza-zagrozen-na-obszarach-wodnych-Gm.-Lipiany-2025.pdf)
(strony 31, 27 i 21). Równoległe kontury wokół brzegów są dekoracją, nie pomiarem głębokości.

Archiwa, lokalne instrukcje, prompty, dane środowiska i pliki poświadczeń są
wykluczone z repozytorium przez `.gitignore`.
