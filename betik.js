const kavramListesiAlani = document.getElementById("kavram-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugme");
const temaDugme = document.getElementById("tema-dugme");

let tumKavramlar = [];
let seciliHafta = "tumu";

function metniDuzenle(metin) {
  return String(metin)
    .toLocaleLowerCase("tr-TR")
    .trim();
}

function filtrele() {
  const arama = metniDuzenle(aramaKutusu.value);

  const filtrelenmisListe = tumKavramlar.filter((kavram) => {
    const aramaUyuyor =
      metniDuzenle(kavram.terim).includes(arama) ||
      metniDuzenle(kavram.ingilizce).includes(arama) ||
      metniDuzenle(kavram.tanim).includes(arama) ||
      metniDuzenle(kavram.ornek).includes(arama);

    const haftaUyuyor =
      seciliHafta === "tumu" ||
      String(kavram.hafta) === seciliHafta;

    return aramaUyuyor && haftaUyuyor;
  });

  kartlariCiz(filtrelenmisListe);
}

function kartlariCiz(liste) {
  kavramListesiAlani.innerHTML = "";

  durumBilgisi.textContent = `${liste.length} kavram gösteriliyor`;

  if (liste.length === 0) {
    const mesaj = document.createElement("p");
    mesaj.className = "sonuc-yok";
    mesaj.textContent = "Aramanıza uygun kavram yok.";

    kavramListesiAlani.appendChild(mesaj);
    return;
  }

  liste.forEach((kavram, index) => {
    const kart = document.createElement("article");
    kart.className = "kavram-karti";
    kart.style.animationDelay = `${Math.min(index * 0.05, 0.5)}s`;

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim;

    const ingilizce = document.createElement("p");
    ingilizce.className = "ingilizce-ad";
    ingilizce.textContent = kavram.ingilizce;

    const hafta = document.createElement("span");
    hafta.className = "hafta-etiketi";
    hafta.textContent = `Hafta ${kavram.hafta}`;

    const tanim = document.createElement("p");
    tanim.className = "tanim-metni";
    tanim.textContent = kavram.tanim;

    const ornekKutusu = document.createElement("div");
    ornekKutusu.className = "ornek-kutusu";

    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Örnek: ";

    const ornekMetin = document.createElement("code");
    ornekMetin.textContent = kavram.ornek;

    ornekKutusu.appendChild(ornekBaslik);
    ornekKutusu.appendChild(ornekMetin);

    kart.appendChild(baslik);
    kart.appendChild(ingilizce);
    kart.appendChild(hafta);
    kart.appendChild(tanim);
    kart.appendChild(ornekKutusu);

    kavramListesiAlani.appendChild(kart);
  });
}

// ARAMA İŞLEVİ
aramaKutusu.addEventListener("input", filtrele);

// HAFTA FİLTRELEME
haftaDugmeleri.forEach((buton) => {
  buton.addEventListener("click", () => {
    haftaDugmeleri.forEach((digerButon) => {
      digerButon.classList.remove("secili");
      digerButon.setAttribute("aria-pressed", "false");
    });

    buton.classList.add("secili");
    buton.setAttribute("aria-pressed", "true");

    seciliHafta = buton.dataset.hafta;

    filtrele();
  });
});

// TEMA DEĞİŞTİRME
if (temaDugme) {
  temaDugme.addEventListener("click", () => {
    document.body.classList.toggle("acik-tema");
    const acikMi = document.body.classList.contains("acik-tema");
    temaDugme.textContent = acikMi ? "🌙 Koyu Tema" : "☀️ Açık Tema";
  });
}

// JSON DOSYASINI YÜKLE
async function kavramlariYukle() {
  durumBilgisi.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");

    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    tumKavramlar = await yanit.json();

    filtrele();
  } catch (hata) {
    durumBilgisi.textContent = "Kavramlar yüklenirken bir hata oluştu.";
    console.error("Veri yükleme hatası:", hata);
  }
}

haftaDugmeleri.forEach((buton) => {
  buton.setAttribute(
    "aria-pressed",
    buton.classList.contains("secili") ? "true" : "false"
  );
});

kavramlariYukle();
