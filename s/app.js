const VARSAYILAN_SURE = 25 * 60;
let kalanSaniye = VARSAYILAN_SURE;
let zamanlayici = null;
let tamamlanan = Number(localStorage.getItem("pomodoroOturum")) || 0;

const sureEl = document.getElementById("sure");
const ozetEl = document.getElementById("ozet");

function ekraniGuncelle() {
    const dk = String(Math.floor(kalanSaniye / 60)).padStart(2, "0");
    const sn = String(kalanSaniye % 60).padStart(2, "0");
    sureEl.textContent = `${dk}:${sn}`;
    ozetEl.textContent = `Tamamlanan Oturum: ${tamamlanan}`;
}

function baslat() {
    if (zamanlayici !== null) return;
    zamanlayici = setInterval(() => {
        if (kalanSaniye > 0) {
            kalanSaniye--;
            ekraniGuncelle();
        } else {
            durdur();
            tamamlanan++;
            localStorage.setItem("pomodoroOturum", tamamlanan);
            kalanSaniye = VARSAYILAN_SURE;
            ekraniGuncelle();
            alert("Tebrikler! 25 dakikalık oturum tamamlandı.");
        }
    }, 1000);
}

function durdur() {
    clearInterval(zamanlayici);
    zamanlayici = null;
}

function sifirla() {
    durdur();
    kalanSaniye = VARSAYILAN_SURE;
    ekraniGuncelle();
}

ekraniGuncelle();
