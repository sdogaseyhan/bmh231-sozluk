const kavramListesiAlani = document.getElementById("kavram-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");

let tumKavramlar = [];

function kartlariCiz(liste) {
  kavramListesiAlani.innerHTML = "";

  if (liste.length === 0) {
    durumBilgisi.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  durumBilgisi.textContent = `${liste.length} kavram gösteriliyor`;

  liste.forEach((kavram) => {
    const kart = document.createElement("article");
    kart.className = "kavram-karti";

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

async function kavramlariYukle() {
  durumBilgisi.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    tumKavramlar = await yanit.json();
    kartlariCiz(tumKavramlar);
  } catch (hata) {
    durumBilgisi.textContent = "Kavramlar yüklenirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.";
    console.error("Veri yükleme hatası:", hata);
  }
}

kavramlariYukle();
