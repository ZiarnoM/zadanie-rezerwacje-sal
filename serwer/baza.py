"""Połączenie z bazą SQLite, schemat i dane przykładowe."""

import sqlite3

SCHEMAT = """
CREATE TABLE IF NOT EXISTS najemcy (
    id INTEGER PRIMARY KEY,
    nazwa TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sale (
    id INTEGER PRIMARY KEY,
    nazwa TEXT NOT NULL,
    pietro INTEGER NOT NULL,
    miejsca INTEGER NOT NULL,
    czynna INTEGER NOT NULL DEFAULT 1   -- 0 = wyłączona z użytku (np. remont)
);

CREATE TABLE IF NOT EXISTS rezerwacje (
    id INTEGER PRIMARY KEY,
    sala_id INTEGER NOT NULL REFERENCES sale(id),
    najemca_id INTEGER NOT NULL REFERENCES najemcy(id),
    poczatek TEXT NOT NULL,  -- 'RRRR-MM-DD GG:MM'
    koniec TEXT NOT NULL     -- 'RRRR-MM-DD GG:MM'
);
"""

NAJEMCY = [
    (1, "Kancelaria Nowak"),
    (2, "Studio Grafiki Pixel"),
    (3, "Biuro Rachunkowe Saldo"),
]

SALE = [
    (1, "Warta", 2, 6, 1),
    (2, "Cytadela", 2, 12, 1),
    (3, "Malta", 4, 4, 1),
    (4, "Rusałka", 4, 20, 1),
    (5, "Strzeszyn", 5, 10, 0),
]

REZERWACJE = [
    (1, 1, 1, "2026-12-07 09:00", "2026-12-07 10:00"),
    (2, 1, 2, "2026-12-07 10:30", "2026-12-07 11:30"),
    (3, 2, 3, "2026-12-07 13:00", "2026-12-07 15:00"),
    (4, 4, 1, "2026-12-08 10:00", "2026-12-08 12:00"),
]


def polacz(sciezka: str = "rezerwacje.db") -> sqlite3.Connection:
    polaczenie = sqlite3.connect(sciezka, check_same_thread=False)
    polaczenie.row_factory = sqlite3.Row
    polaczenie.executescript(SCHEMAT)
    if polaczenie.execute("SELECT COUNT(*) FROM sale").fetchone()[0] == 0:
        wstaw_dane_przykladowe(polaczenie)
    return polaczenie


def wstaw_dane_przykladowe(polaczenie: sqlite3.Connection) -> None:
    polaczenie.executemany("INSERT INTO najemcy VALUES (?, ?)", NAJEMCY)
    polaczenie.executemany("INSERT INTO sale VALUES (?, ?, ?, ?, ?)", SALE)
    polaczenie.executemany("INSERT INTO rezerwacje VALUES (?, ?, ?, ?, ?)", REZERWACJE)
    polaczenie.commit()
