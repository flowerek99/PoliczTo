# PoliczTo — uruchomienie i publikacja

## Co zawiera projekt
- Strona główna z wyszukiwaniem kalkulatorów.
- 9 osobnych podstron narzędziowych.
- Kalkulator IB MYP w dwóch trybach: pojedyncze wyniki dla kryteriów A–D lub gotowe średnie.
- Responsywny wygląd na telefonach i komputerach.
- Miejsca na reklamy jako placeholdery (reklamy nie są jeszcze aktywne).

## Uruchomienie na komputerze
1. Rozpakuj ZIP.
2. Otwórz `index.html` w przeglądarce.
3. Nie trzeba instalować Node.js, npm ani żadnych bibliotek.

Możesz też uruchomić prosty serwer lokalny z folderu projektu poleceniem `python -m http.server 8000`, a następnie wejść na `http://localhost:8000`.

## Publikacja za darmo
Możesz wgrać cały folder do repozytorium GitHub i włączyć GitHub Pages (Settings → Pages → Deploy from a branch → main / root). Alternatywnie użyj Cloudflare Pages. Nie zmieniaj struktury folderów: pliki HTML muszą pozostać obok katalogu `assets`.

## Przed publikacją
1. Wybierz domenę i podmień `twoja-domena.pl` w `sitemap.xml` oraz `robots.txt`.
2. Uzupełnij dane administratora w `polityka-prywatnosci.html`. To obecnie szablon, nie gotowa porada prawna.
3. Sprawdź wszystkie kalkulatory i treści na urządzeniu mobilnym.
4. Kalkulator punktów do liceum ma charakter orientacyjny. Zweryfikuj współczynniki i limity z zasadami naboru na dany rok.
5. Miejsca reklamowe są puste. Po akceptacji przez sieć reklamową dodaj jej kod i wymagany mechanizm zgód/certyfikowane CMP dla użytkowników z EOG. Nie zachęcaj użytkowników do klikania reklam.

## Kalkulator IB MYP
- Tryb „Mam pojedyncze oceny”: dodajesz dowolną liczbę wyników 0–8 dla kryteriów A, B, C i D; kalkulator liczy średnią każdego kryterium.
- Tryb „Mam już średnie”: podajesz gotowe średnie 0–8.
- Suma czterech średnich jest przeliczana bez zaokrąglania: 31–32 → 6; 26–poniżej 31 → 5; 21–poniżej 26 → 4; 16–poniżej 21 → 3; 11–poniżej 16 → 2; 0–poniżej 11 → 1.

## Edycja
- Wygląd: `assets/style.css`
- Działanie kalkulatorów: `assets/app.js`
- Treść i SEO każdej podstrony: odpowiedni plik `.html`


## Miejsca reklamowe

W projekcie dodano dodatkowe placeholdery reklamowe (to jeszcze nie są aktywne reklamy):

- strona główna: baner pod nagłówkiem, boczne kolumny na szerokich ekranach, slot między sekcjami oraz baner na dole;
- każda podstrona kalkulatora: baner nad kalkulatorem, lewy i prawy panel na szerokich ekranach, slot w treści kalkulatora, slot w bocznym panelu i baner na dole;
- na tabletach i telefonach boczne kolumny są ukrywane, a reklamy treściowe pozostają w układzie jednokolumnowym.

Aby uruchomić reklamy, po uzyskaniu akceptacji sieci reklamowej należy zastąpić zawartość odpowiednich elementów `.ad-slot` kodem reklamowym i dodać wymagany skrypt wydawcy oraz mechanizm zgód (CMP) dla użytkowników z EOG. Nie umieszczaj kodu reklamowego w sposób powodujący przypadkowe kliknięcia ani nie zmieniaj pustych placeholderów w elementy udające przyciski lub nawigację.
