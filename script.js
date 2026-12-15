
function ekranGoster(html, ekran) {
    const kutu = document.querySelector(".kutu");

    kutu.classList.remove("ekran-gel");
    kutu.classList.add("gecis");

    setTimeout(() => {
        document.body.className = "ekran-" + ekran;
        kutu.innerHTML = html;

        kutu.classList.remove("gecis");
        void kutu.offsetWidth;
        kutu.classList.add("ekran-gel");

    }, 300);
}


/* Karşılama */

function basla() {
    ekranGoster(`
        <h1>1. Soru</h1>
        <p>Meryem'in evcil hayvanı nedir?</p>

        <button onclick="evcilHayvanCevap(1)">Kedi</button>
        <button onclick="evcilHayvanCevap(0)">Köpek</button>
        <button onclick="evcilHayvanCevap(0)">Kuş</button>
        <button onclick="evcilHayvanCevap(0)">Tavşan</button>
    `, "soru1");
}

function hayir() {
    ekranGoster(`
        <h1>Emin misin?</h1>
        <p>Bence bir şans vermelisin</p>
        <button onclick="basla()">Teste başla</button>
    `, "giris");
}

/* 1. Soru */

function evcilHayvanCevap(dogru) {
    if (dogru === 1) {
        ekranGoster(`
            <h1>Doğru cevap</h1>
            <p>Meryem'in bir kedisi var</p>
            <button onclick="kediAdiSorusu()">Devam et</button>
        `, "soru1");
    } else {
        alert("Yanlış cevap tekrar dene");
    }
}

/* 2. Soru */

function kediAdiSorusu() {
    ekranGoster(`
        <h1>2. Soru</h1>
        <p>Meryem'in kedisinin adı nedir?</p>

        <button onclick="kediAdiCevap(0)">Lila</button>
        <button onclick="kediAdiCevap(0)">Luma</button>
        <button onclick="kediAdiCevap(0)">Nala</button>
        <button onclick="kediAdiCevap(1)">Luna</button>
    `, "soru2");
}

function kediAdiCevap(dogru) {
    if (dogru === 1) {
        ekranGoster(`
            <div class="luna-mesaj">
                <h1>Lunaaaaa!</h1>
                <p>Doğru bildin</p>
            </div>

            <button class="ok-buton" onclick="cicekSorusu()">➜</button>
        `, "luna");
    } else {
        alert("Yanlış cevap tekrar dene");
    }
}

/* 3. Soru */

function cicekSorusu() {
    ekranGoster(`
        <h1>3. Soru</h1>
        <p>Meryem hangi çiçeği seviyor?</p>

        <button onclick="cevapla(0)">Lale</button>
        <button onclick="cevapla(0)">Gül</button>
        <button onclick="cevapla(0)">Sakura</button>
        <button onclick="cevapla(1)">Lilyum</button>
    `, "soru3");
}

function cevapla(dogru) {
    if (dogru === 1) {
        ekranGoster(`
            <h1>Doğru cevap</h1>
            <p>Bir soru daha var</p>
            <button onclick="ikinciSoru()">Devam et</button>
        `, "soru3");
    } else {
        alert("Yanlış cevap tekrar dene");
    }
}

/* 4. Soru */

function ikinciSoru() {
    ekranGoster(`
        <h1>4. Soru</h1>
        <p>Meryem hangi renk lilyumu seviyor?</p>
        <button onclick="ikinciCevap(0)">Beyaz lilyum</button>
        <button onclick="ikinciCevap(0)">Pembe lilyum</button>
        <button onclick="ikinciCevap(0)">Sarı lilyum</button>
        <button onclick="ikinciCevap(1)">Mavi lilyum</button>
    `, "soru4");
}

/* Final */

function ikinciCevap(dogru) {
  if (dogru === 1) {
    ekranGoster(`
        <div class="gizli-mesaj" onclick="mesajAc()">
            Küçük bir sır...
        </div>

        <h1>Tebrikler Meryem</h1>
        <p>Senin için bir mavi lilyum</p>
        <p>Umarım bu küçük sürpriz yüzünde bir tebessüm oluşturur</p>
    `, "final");
}
}

function mesajAc() {
    ekranGoster(`
        <div class="kalp-tunel">
            <svg viewBox="0 0 500 500" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <filter id="neon">
                        <feGaussianBlur stdDeviation="5" result="blur"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                <g fill="none" stroke="#ff42e8" stroke-width="2.5" filter="url(#neon)">
                    <path d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                    <path transform="translate(25 25) scale(.9)" d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                    <path transform="translate(50 50) scale(.8)" d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                    <path transform="translate(75 75) scale(.7)" d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                    <path transform="translate(100 100) scale(.6)" d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                    <path transform="translate(125 125) scale(.5)" d="M250 440 C210 400 35 290 35 155 C35 45 175 15 250 120 C325 15 465 45 465 155 C465 290 290 400 250 440Z"/>
                </g>
            </svg>
            <div class="merkez-kalp">♥</div>
        </div>

        <div class="ozel-mesaj">
            <h1>Bir mesajım var</h1>
            <p>Özür dilerim elimden bu kadar geldi daha iyisini yapamadım umarım beğenmişsindir.</p>
            <button onclick="finaleDon()">Geri dön</button>
        </div>
    `, "mesaj");
}


function finaleDon() {
    ekranGoster(`
        <div class="gizli-mesaj" onclick="mesajAc()">
            Küçük bir sır...
        </div>
        <h1>Tebrikler Meryem</h1>
        <p>Senin için bir mavi lilyum</p>
        <p>Umarım bu küçük sürpriz yüzünde bir tebessüm oluşturur</p>
    `, "final");
}