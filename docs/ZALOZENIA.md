# Założenia

Rejestr decyzji. Nowa decyzja na dół, z datą.

1. **Budynek jest otwarty 7:00–20:00.** Rezerwacje tylko w tych godzinach, w obrębie jednego dnia.
2. **Sala wyłączona z użytku (`czynna = 0`, np. remont) nie jest dostępna.** Nie da się jej
   zarezerwować i nie pokazujemy jej jako wolnej. Na liście sal widać ją jako „wyłączona”.
3. **Rezerwacje mogą stykać się końcami.** Spotkanie 9:00–10:00 i 10:00–11:00 w tej samej sali to nie kolizja.
4. **Najemca widzi wszystkie rezerwacje w budynku**, ale odwołać może tylko swoje.
5. **Logowanie jest poza zakresem tej wersji.** Najemcę wskazuje nagłówek `X-Najemca-Id`.
6. **Czas zapisujemy jako tekst `RRRR-MM-DD GG:MM`** (czas lokalny), bez stref czasowych.

## Odrzucone

- PostgreSQL zamiast SQLite: przy jednym budynku zbędne.
- React na stronie: za mała strona, żeby to się opłacało.
