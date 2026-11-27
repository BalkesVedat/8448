
function Mesaj() {

    alert('Mesaj Fonksiyonu cagirildi. Bu kod site.js isimli harici javascript dosyasinda yazildi ve oradan cagirildi.');

}

function Hesapla() {

    let sayi1 = document.getElementById('sayi1').value;
    let sayi2 = document.getElementById('sayi2').value;
    let islem = document.getElementById('islem').value;
    let sonuc = 0;

    const pi = Math.PI;

    switch (islem) {
        case '+':
            sonuc = parseFloat(sayi1) + parseFloat(sayi2);
            break;
        case '-':
            sonuc = sayi1 - sayi2;
            break;
        case '*':
            sonuc = sayi1 * sayi2;
            break;
        case '/':
            sonuc = sayi2 == 0 ? 0 : sayi1 / sayi2 ;  // ternary - ?: - if in operatör versiyonu
            break;
        default:
            sonuc = 0;
            break;
    }

    document.getElementById("sonuc").value = sonuc;

}

function HesaplaIF() {

    let sayi1 = document.getElementById('sayi1IF').value;
    let sayi2 = document.getElementById('sayi2IF').value;
    let islem = document.getElementById('islemIF').value;
    let sonuc = 0;

    const pi = Math.PI;

    if (islem == "+") {
        sonuc = parseFloat(sayi1) + parseFloat(sayi2);
    } else if (islem == "-") {
        sonuc = parseFloat(sayi1) - parseFloat(sayi2);
    } else if (islem == "*") {
        sonuc = parseFloat(sayi1) * parseFloat(sayi2);
    } else if (islem == "/") {
        sonuc = sayi2 == 0 ? 0 : sayi1 / sayi2;  // ternary - ?: - if in operatör versiyonu
    } else {
        sonuc = 0;
    }

    document.getElementById("sonucIF").value = sonuc;
}

function Cikis() {
    let secim = document.getElementById("secim");

    if (secim.value == 'Evet') {
        window.close();
    }
    else {
        alert('Cikis iptal edildi.');
    }
}