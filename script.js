// Absoluuttiset nollapisteet
const NOLLAPISTE_C = -273.15;
const NOLLAPISTE_F = -459.67;

// Celcius fahrenheitiksi
function celsiusFahrenheitiksi(c) {
    return c * 9 / 5 + 32;
}

// Fahrenheitit celssiuksessi
function fahrenheitCelsiukseksi(f) {
    return (f - 32) * 5 / 9;
}

// Palauttaa valitun desimaalien määrän
function haeDesimaalit() {
    const valittu = document.querySelector('input[name="desimaalit"]:checked');
    return valittu ? Number(valittu.value) : 1;
}

// Näyttää viestin vastauselementissä
function naytaViesti(teksti, onVirhe) {
    const vastaus = document.getElementById("vastaus");
    vastaus.textContent = teksti;
    vastaus.className = onVirhe ? "virhe" : "tulos";
}

// Pääfunktio
function muunna() {
    const syote = document.getElementById("lampotila").value.trim();
    const suunta = document.getElementById("suunta").value;
    const desimaalit = haeDesimaalit();

    // onko lämpötila annettu
    if (syote === "") {
        naytaViesti("Virhe: syötä lämpötila.", true);
        return;
    }

    // pilkun hyväksyminen desimaalierottimena
    const luku = Number(syote.replace(",", "."));

    // onko syöte lukuarvo
    if (isNaN(luku)) {
        naytaViesti("Virhe: lämpötilan täytyy olla lukuarvo.", true);
        return;
    }

    if (suunta === "CtoF") {
        if (luku < NOLLAPISTE_C) {
            naytaViesti("Virhe: lämpötila ei voi olla pienempi kuin absoluuttinen nollapiste (-273,15 °C).", true);
            return;
        }
        const tulos = celsiusFahrenheitiksi(luku);
        naytaViesti(luku + " °C = " + tulos.toFixed(desimaalit) + " °F", false);
    } else {
        if (luku < NOLLAPISTE_F) {
            naytaViesti("Virhe: lämpötila ei voi olla pienempi kuin absoluuttinen nollapiste (-459,67 °F eli -273,15 °C).", true);
            return;
        }
        const tulos = fahrenheitCelsiukseksi(luku);
        naytaViesti(luku + " °F = " + tulos.toFixed(desimaalit) + " °C", false);
    }
}

document.getElementById("muunna").addEventListener("click", muunna);

document.getElementById("lampotila").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        muunna();
    }
});
