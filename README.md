# PoliczMiTo — uruchomienie i publikacja

## Co zawiera projekt
- Stronę główną z wyszukiwaniem kalkulatorów.
- 9 osobnych podstron narzędziowych, w tym kalkulator IB MYP z dwoma trybami.
- Responsywny wygląd na telefonach i komputerach.
- Przygotowane miejsca reklamowe (placeholdery) oraz skrypt Google AdSense w sekcji <head> wszystkich podstron HTML.
- Politykę prywatności i regulamin.

## Uruchomienie lokalne
1. Rozpakuj ZIP.
2. Otwórz `index.html` w przeglądarce.
3. Nie trzeba instalować Node.js, npm ani bibliotek.

## Publikacja na Netlify
1. Zaloguj się do Netlify.
2. Utwórz nową stronę i wgraj zawartość tego folderu (nie sam ZIP jako pojedynczy plik).
3. Adres projektu ustawiony w plikach to `https://policzmito.netlify.app`.
4. Po publikacji sprawdź stronę główną, wszystkie kalkulatory i linki w stopce.

## Ważne przed publicznym uruchomieniem
- W `polityka-prywatnosci.html` i `regulamin.html` uzupełnij prawdziwy adres usługodawcy. Nie publikuj placeholdera `[UZUPEŁNIJ ...]`. Art. 5 ustawy o świadczeniu usług drogą elektroniczną wymaga podania przez osobę fizyczną m.in. miejsca zamieszkania i adresu.
- Dokumenty opisują aktualny stan kodu: brak kont, formularzy, newslettera i Google Analytics. Skrypt AdSense jest obecny na wszystkich podstronach, ale samo jego dodanie nie oznacza zatwierdzenia witryny ani aktywnej emisji reklam. Dane wpisywane do kalkulatorów są przetwarzane w przeglądarce.
- Strona używa Google Fonts z zewnętrznych serwerów Google; polityka prywatności informuje o tym połączeniu.
- Pojedynczy skrypt AdSense jest już dodany do sekcji <head> na każdej podstronie HTML. Puste sloty reklamowe nie są jeszcze przypisane do konkretnych jednostek reklamowych. Auto ads można skonfigurować w panelu AdSense po dodaniu i zatwierdzeniu witryny.
- W katalogu głównym znajduje się `ads.txt` z wpisem dla podanego identyfikatora wydawcy. Po wdrożeniu sprawdź go pod adresem `https://policzmito.netlify.app/ads.txt`.
- Przed wyświetlaniem reklam spersonalizowanych w EOG, Wielkiej Brytanii i Szwajcarii Google wymaga CMP certyfikowanej przez Google i zintegrowanej z IAB TCF. Szczegóły: https://support.google.com/adsense/answer/13554116?hl=pl
- Ponieważ serwis jest używany także przez nastolatków, przed aktywacją reklam sprawdź ustawienia ochrony małoletnich i zasady Google dotyczące reklam kierowanych do osób niepełnoletnich. Nie zakładaj, że zwykły baner cookies rozwiązuje wszystkie te kwestie.
- Polityka prywatności i regulamin są roboczymi dokumentami informacyjnymi, a nie indywidualną poradą prawną. Przed monetyzacją warto zweryfikować je z prawnikiem lub specjalistą ochrony danych.

## Pliki
- `index.html` — strona główna.
- `assets/style.css` — wygląd.
- `assets/app.js` — logika kalkulatorów.
- `polityka-prywatnosci.html` — informacje o prywatności.
- `regulamin.html` — warunki korzystania z serwisu.
- `sitemap.xml` i `robots.txt` — podstawowe pliki dla wyszukiwarek.
- `ads.txt` — deklaracja autoryzowanego sprzedawcy reklam.
