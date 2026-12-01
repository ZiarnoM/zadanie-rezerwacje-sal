"""Uruchamia aplikację: python main.py, potem http://localhost:8000

Inny port: python main.py 8080
"""

import sys

from serwer import api, baza


def main() -> None:
    polaczenie = baza.polacz()
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    serwer = api.utworz_serwer(polaczenie, port=port)
    print(f"Aplikacja działa: http://localhost:{port}  (Ctrl+C kończy)")
    try:
        serwer.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
