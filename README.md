# Rezerwacje sal w biurowcu

Zadanie rekrutacyjne Proxin Development. Mała aplikacja do rezerwowania sal konferencyjnych przez najemców biurowca.

## Uruchomienie

Potrzebny jest tylko Python 3.10 lub nowszy. Projekt nie ma zewnętrznych bibliotek, więc niczego nie trzeba instalować.

```
python main.py
```

Potem otwórz w przeglądarce http://localhost:8000. Jeśli port 8000 jest zajęty, podaj inny: `python main.py 8080`.

Przy pierwszym uruchomieniu powstaje plik `rezerwacje.db` z danymi przykładowymi. Żeby zacząć od nowa, usuń ten plik.

Testy:

```
python -m unittest
```

## Zadanie

Najemcy chcą szybko sprawdzić, które sale są wolne w danym czasie.

1. Dodaj do API sprawdzanie wolnych sal: dzień, godzina od, godzina do i opcjonalnie minimalna liczba miejsc.
2. Dodaj na stronie miejsce, w którym najemca to sprawdzi.
3. Dopisz testy.

Korzystaj z narzędzia AI, którego używasz na co dzień. Mów na głos, co robisz i dlaczego.
