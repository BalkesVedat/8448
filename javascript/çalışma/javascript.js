// JavaScript source code

setInterval(Saat, 1000);
Saat();

function basamakDuzelt(bilgi) {
    return String(bilgi).padStart(2, "0");
}

function Saat() {
    const zaman = new Date();
    let hh = basamakDuzelt(zaman.getHours());
    let mm = basamakDuzelt(zaman.getMinutes());
    let ss = basamakDuzelt(zaman.getSeconds());

    document.getElementById("saat").innerHTML = `${hh}:${mm}:${ss}`;
}


document.getElementById("btnYukari").addEventListener("click", function () {
    window.scrollTo({top:0,behavior:"smooth"});
});

document.getElementById("txtKutu").addEventListener("input", function () {
    console.log(this.value);
});

