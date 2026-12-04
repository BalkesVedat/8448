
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


function SayilariTopla(){

    let toplam = 0;

    for (var i = 1; i <= 10; i++) {
        toplam +=i;
    }

    alert("1-10 arasi sayilarin toplami : " + toplam)

}

function NotHesapla() {

    let deger = -1;
    let toplam = 0;
    let gelenStr="a";

    for (var i = 1; i <= 3; i++) {

        while (deger < 0 || deger > 100 || isNaN(deger)  ) {

            gelenStr = prompt(i + ". not için 0-100 arasý bir deðer giriniz : ", 0);

            deger = parseInt(gelenStr);

            if (deger >= 0 && deger <= 100 && !isNaN(deger)) {
                toplam += deger;
            }
        }
        
        deger = -1;
        gelenStr = "a";
    }

    alert("Not ortalamasi : " + toplam/(i-1));


}


function DiziListele() {
    var dizi = ["Adana", "Ankara", "Istanbul"];

    var dizi2 = new Array(3);

    dizi2[0] = "Ali";
    dizi2[1] = "Veli";
    dizi2[2] = "Ayþe";

    dizi.forEach(
        function (value) {
            document.write(value);
         }
    );

}



function Makale1DetayGoster() {

    document.getElementById("makale1detay").style.display = "inline"; 
    document.getElementById("makale1detaylink1").style.display = "none";

}


function Makale1DetayGizle() {
    document.getElementById("makale1detay").style.display = "none";
    document.getElementById("makale1detaylink1").style.display = "inline";
}

function sssGizleGoster(nesne) {
    const eleman = nesne.firstElementChild;

    if (eleman) {

        if (eleman.style.display == "none" || eleman.style.display == "" ) {
            eleman.style.display = "block";
        }
        else {
            eleman.style.display = "none";
        }
    }
}


window.addEventListener('load', function () {

    // alert('ddddddeeeeennnnneeemmmmmmeeee');
    const dugme = document.getElementById("btnDelegeTest");

    dugme.addEventListener('click', function () {

        document.body.style.backgroundColor = '#00FF00';

    });


    const basliklar = document.querySelectorAll(".sss");

    console.log(basliklar); 

    basliklar.forEach(function(baslik) {

        baslik.addEventListener('click', (event) => {

            const eleman = event.target.firstElementChild;

            if (eleman) {

                if (eleman.style.display == "none" || eleman.style.display == "") {
                    eleman.style.display = "block";
                }
                else {
                    eleman.style.display = "none";
                }
            }

        });

    });






});






