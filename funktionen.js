const anzeige = document.getElementById("anzeige");

function eingabe(wert) {
    anzeige.value = anzeige.value + wert;
}
function berechnen() {
    try {
        anzeige.value = eval(anzeige.value);
    } catch (error) {
        anzeige.value = "Fehler";
    }
}
function loeschen() {
    anzeige.value = "";
}
