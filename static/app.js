// Strona rezerwacji: pobiera dane z /api/... i odświeża tabele.

const $ = (sel) => document.querySelector(sel);

function najemcaId() {
  return $("#najemca").value;
}

async function api(metoda, adres, cialo) {
  const odp = await fetch(adres, {
    method: metoda,
    headers: { "Content-Type": "application/json", "X-Najemca-Id": najemcaId() },
    body: cialo ? JSON.stringify(cialo) : undefined,
  });
  const dane = await odp.json();
  if (!odp.ok) throw new Error(dane.blad || "Błąd serwera");
  return dane;
}

function pokazKomunikat(tekst, czyBlad = false) {
  const el = $("#komunikat");
  el.textContent = tekst;
  el.className = czyBlad ? "blad" : "";
}

async function wczytajNajemcow() {
  const najemcy = await api("GET", "/api/najemcy");
  $("#najemca").innerHTML = najemcy
    .map((n) => `<option value="${n.id}">${n.nazwa}</option>`)
    .join("");
}

async function wczytajSale() {
  const sale = await api("GET", "/api/sale");
  $("#sale tbody").innerHTML = sale
    .map(
      (s) => `<tr class="${s.czynna ? "" : "nieczynna"}">
        <td>${s.nazwa}</td><td>${s.pietro}</td><td>${s.miejsca}</td>
        <td>${s.czynna ? "czynna" : "wyłączona"}</td></tr>`
    )
    .join("");
  $("#sala-wybor").innerHTML = sale
    .filter((s) => s.czynna)
    .map((s) => `<option value="${s.id}">${s.nazwa} (${s.miejsca} os.)</option>`)
    .join("");
}

async function wczytajRezerwacje() {
  const dzien = $("#dzien").value;
  const lista = await api("GET", `/api/rezerwacje?dzien=${dzien}`);
  if (lista.length === 0) {
    $("#rezerwacje tbody").innerHTML = `<tr><td colspan="4">Brak rezerwacji</td></tr>`;
    return;
  }
  $("#rezerwacje tbody").innerHTML = lista
    .map(
      (r) => `<tr>
        <td>${r.poczatek.slice(11)}–${r.koniec.slice(11)}</td>
        <td>${r.sala}</td><td>${r.najemca}</td>
        <td>${String(r.najemca_id) === najemcaId()
          ? `<button class="odwolaj" data-id="${r.id}">Odwołaj</button>` : ""}</td></tr>`
    )
    .join("");
}

$("#rezerwacje").addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  try {
    await api("DELETE", `/api/rezerwacje/${id}`);
    pokazKomunikat("Rezerwacja odwołana");
    wczytajRezerwacje();
  } catch (err) {
    pokazKomunikat(err.message, true);
  }
});

$("#nowa").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const dzien = $("#dzien").value;
  try {
    const wynik = await api("POST", "/api/rezerwacje", {
      sala_id: f.get("sala_id"),
      poczatek: `${dzien} ${f.get("od")}`,
      koniec: `${dzien} ${f.get("do")}`,
    });
    pokazKomunikat(`Zarezerwowano, numer ${wynik.id}`);
    wczytajRezerwacje();
  } catch (err) {
    pokazKomunikat(err.message, true);
  }
});

$("#dzien").addEventListener("change", wczytajRezerwacje);
$("#najemca").addEventListener("change", wczytajRezerwacje);

(async () => {
  await wczytajNajemcow();
  await wczytajSale();
  await wczytajRezerwacje();
})();
