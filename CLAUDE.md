# Rezerwacje sal

Aplikacja do rezerwacji sal konferencyjnych przez najemców biurowca.

## Układ

- `serwer/rezerwacje.py` — logika (bez HTTP)
- `serwer/api.py` — API w JSON i serwowanie strony
- `serwer/baza.py` — schemat SQLite i dane przykładowe
- `static/` — strona (HTML, CSS, JS bez frameworka)
- `tests/` — testy (`python -m unittest`)
- `docs/ZALOZENIA.md` — decyzje i reguły biznesowe. **Przeczytaj przed zmianą.**

## Zasady

- Tylko biblioteka standardowa Pythona. Nowa zależność to decyzja do `docs/ZALOZENIA.md`.
- Logika w `rezerwacje.py`, `api.py` tylko tłumaczy HTTP na wywołania funkcji.
- Nowa funkcja = nowe testy. Przed „gotowe” uruchom `python -m unittest` i sprawdź w przeglądarce.
- Nazwy w kodzie po polsku, bez polskich znaków.
