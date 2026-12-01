(function () {
  var A = window.AYAR, K = window.KATEGORILER;
  var liste = window.CALISMALAR.filter(function (c) { return !c.gizle; });
  var izgara = document.getElementById('izgara');
  var suzgec = document.getElementById('suzgec');

  // Üst sahne: iki görsel yüklenince (en çok 2,5 sn beklenir) giriş animasyonu bir kez oynar
  var sahne = document.getElementById('sahne');
  if (sahne) {
    var bekleyen = sahne.querySelectorAll('.s-kart .s-gorsel'), kalan = bekleyen.length, basladi = false;
    var basla = function () { if (!basladi) { basladi = true; sahne.classList.add('oyna'); } };
    bekleyen.forEach(function (im) {
      if (im.complete) { if (--kalan === 0) basla(); }
      else im.addEventListener('load', function () { if (--kalan === 0) basla(); }), im.addEventListener('error', basla);
    });
    setTimeout(basla, 2500);
  }
  var azHareket = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Döngü: her turda sıradaki firmanın eski sitesi girer, yenisi çıkar
  var sahneListe = (window.SAHNE || []).map(function (s) { return liste.find(function (c) { return c.slug === s; }); }).filter(Boolean);
  if (!sahneListe.length) sahneListe = liste;
  if (sahne && !azHareket && sahneListe.length > 1) {
    var eskiImg = sahne.querySelector('.s-eski .s-gorsel'), yeniImg = sahne.querySelector('.s-yeni .s-gorsel'), logolar = sahne.querySelectorAll('.s-logo img');
    var sira = Math.max(0, sahneListe.findIndex(function (c) { return yeniImg.getAttribute('src').indexOf('/' + c.slug + '-') > -1; }));
    var hazirla = function (c) { [new Image(), new Image()].forEach(function (im, i) { im.src = 'img/' + c.slug + (i ? '-yeni' : '-eski') + '.webp'; }); new Image().src = 'img/logo/' + c.slug + '.webp'; };
    var TUR = 7500;
    var sonraki = function () {
      if (document.hidden) { setTimeout(sonraki, 1000); return; }
      sahne.classList.add('cik');
      setTimeout(function () {
        sira = (sira + 1) % sahneListe.length;
        var c = sahneListe[sira];
        eskiImg.src = 'img/' + c.slug + '-eski.webp';
        yeniImg.src = 'img/' + c.slug + '-yeni.webp';
        logolar.forEach(function (l) { l.src = 'img/logo/' + c.slug + '.webp'; });
        hazirla(sahneListe[(sira + 1) % sahneListe.length]);
        sahne.classList.remove('oyna', 'cik');
        void sahne.offsetWidth; // animasyonu baştan başlat
        sahne.classList.add('oyna');
        setTimeout(sonraki, TUR);
      }, 500);
    };
    hazirla(sahneListe[(sira + 1) % sahneListe.length]);
    setTimeout(sonraki, TUR + 1000);
  }
  var gozcu = 'IntersectionObserver' in window ? new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) { if (g.isIntersecting) g.target._oynat(); });
  }, { threshold: 0.6 }) : null;
  document.getElementById('toplam').textContent = liste.length;
  document.getElementById('yil').textContent = new Date().getFullYear();

  function ad(c) { return A.adlarGorunsun ? c.ad : c.anonim; }
  function bilgi(c) { return A.adlarGorunsun ? c.sektor : ''; }
  function el(etiket, ozellik, cocuk) {
    var e = document.createElement(etiket);
    for (var k in ozellik || {}) {
      if (k === 'text') e.textContent = ozellik[k];
      else if (k === 'class') e.className = ozellik[k];
      else e.setAttribute(k, ozellik[k]);
    }
    (cocuk || []).forEach(function (x) { if (x) e.appendChild(x); });
    return e;
  }
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="#14161a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>';

  // Kartlar
  liste.forEach(function (c, i) {
    var baslik = ad(c);
    var yeni = el('img', { class: 'sonra', src: 'img/' + c.slug + '-yeni.webp', alt: baslik + ': yeni tasarım', width: 1200, height: 750, loading: i < 2 ? 'eager' : 'lazy', decoding: 'async' });
    var karsi = el('div', { class: 'karsi' + (A.onceGorunsun ? '' : ' tek') }, [yeni]);
    if (A.onceGorunsun) {
      var eski = el('img', { class: 'once', src: 'img/' + c.slug + '-eski.webp', alt: baslik + ': önceki site', width: 1200, height: 750, loading: i < 2 ? 'eager' : 'lazy', decoding: 'async' });
      var tutamak = el('button', { class: 'tutamak', type: 'button', role: 'slider', 'aria-label': baslik + ': öncesi ve sonrası karşılaştırma', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 50, 'aria-valuetext': 'Yüzde 50 önceki site' });
      tutamak.innerHTML = OK;
      karsi.appendChild(eski);
      karsi.appendChild(el('div', { class: 'kol' }, [tutamak]));
      karsi.appendChild(el('span', { class: 'rozet r-once', text: 'Önce' }));
      karsi.appendChild(el('span', { class: 'rozet r-sonra', text: 'Sonra' }));
      kaydirici(karsi, tutamak);
    } else {
      karsi.appendChild(el('span', { class: 'rozet r-sonra', text: 'Yeni tasarım' }));
    }
    var dugmeler = el('div', { class: 'dugmeler' });
    if (A.demoBaglantisi) {
      dugmeler.appendChild(el('a', { class: 'dugme ana', href: A.demoAdresi + c.slug + '/?goster', target: '_blank', rel: 'noopener', text: 'Canlı demoyu aç ↗' }));
    }
    var tel = el('button', { class: 'dugme', type: 'button', text: 'Telefon görünümü' });
    tel.addEventListener('click', function () { telefonAc(c); });
    dugmeler.appendChild(tel);
    var kart = el('article', { class: 'kart', 'data-kat': c.kat }, [
      karsi,
      el('div', { class: 'kart-alt' }, [el('div', { class: 'kart-logo' }, [el('img', { src: 'img/logo/' + c.slug + '.webp', alt: c.ad + ' logosu', height: 96, loading: 'lazy', decoding: 'async' })]), el('h3', { text: baslik }), el('p', { class: 'kart-bilgi', text: bilgi(c) }), dugmeler]),
    ]);
    izgara.appendChild(kart);
  });

  // Süzgeç
  var secenek = [{ id: 'hepsi', ad: 'Tümü' }].concat(K);
  secenek.forEach(function (s) {
    var adet = s.id === 'hepsi' ? liste.length : liste.filter(function (c) { return c.kat === s.id; }).length;
    if (!adet) return;
    var b = el('button', { type: 'button', 'aria-pressed': s.id === 'hepsi' ? 'true' : 'false' });
    b.textContent = s.ad;
    b.appendChild(el('span', { text: adet }));
    b.addEventListener('click', function () {
      suzgec.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      izgara.querySelectorAll('.kart').forEach(function (k) { k.hidden = !(s.id === 'hepsi' || k.dataset.kat === s.id); });
    });
    suzgec.appendChild(b);
  });

  // Sürüklenebilir çizgi: işaretçi olayları, dikey kaydırma telefonda serbest kalır (touch-action: pan-y)
  function kaydirici(kutu, tutamak) {
    var surukle = false;
    function ayarla(p) {
      p = Math.max(0, Math.min(100, p));
      kutu.style.setProperty('--p', p + '%');
      tutamak.setAttribute('aria-valuenow', Math.round(p));
      tutamak.setAttribute('aria-valuetext', 'Yüzde ' + Math.round(p) + ' önceki site');
    }
    function konum(e) { var r = kutu.getBoundingClientRect(); ayarla((e.clientX - r.left) / r.width * 100); }
    // Otomatik ileri-geri kayma: kart ekrana girince bir tur oynar; kullanıcı dokununca bir daha oynamaz
    var anim = null, dokundu = false;
    function dur() { if (anim) cancelAnimationFrame(anim); anim = null; }
    kutu._oynat = function () {
      if (anim || dokundu || azHareket) return;
      var nokta = [50, 15, 85, 35], sure = 2800, bas = performance.now();
      function kare(t) {
        var x = Math.min(1, (t - bas) / sure), s = x * 3, i = Math.min(2, Math.floor(s)), f = s - i;
        f = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
        ayarla(nokta[i] + (nokta[i + 1] - nokta[i]) * f);
        anim = x < 1 ? requestAnimationFrame(kare) : null;
      }
      anim = requestAnimationFrame(kare);
    };
    gozcu && gozcu.observe(kutu);
    kutu.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dokundu = true; dur();
      surukle = true; kutu.setPointerCapture(e.pointerId); konum(e);
    });
    tutamak.addEventListener('focus', function () { dokundu = true; dur(); });
    kutu.addEventListener('pointermove', function (e) { if (surukle) konum(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (o) { kutu.addEventListener(o, function () { surukle = false; }); });
    tutamak.addEventListener('keydown', function (e) {
      var p = parseFloat(kutu.style.getPropertyValue('--p')) || 50, adim = e.shiftKey ? 20 : 5;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') p -= adim;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') p += adim;
      else if (e.key === 'Home') p = 0;
      else if (e.key === 'End') p = 100;
      else return;
      e.preventDefault(); ayarla(p);
    });
  }

  // Telefon görünümü
  var pencere = document.getElementById('telefon');
  var resim = document.getElementById('telefonGorsel');
  function telefonAc(c) {
    resim.src = 'img/' + c.slug + '-mobil.webp';
    resim.alt = ad(c) + ': yeni tasarımın telefon görünümü';
    document.getElementById('telefonBaslik').textContent = ad(c);
    pencere.querySelector('.telefon-cerceve').scrollTop = 0;
    if (pencere.showModal) pencere.showModal(); else pencere.setAttribute('open', '');
  }
  pencere.querySelector('.kapat').addEventListener('click', function () { pencere.close(); });
  pencere.addEventListener('click', function (e) { if (e.target === pencere) pencere.close(); });
})();

// CV penceresi: menüdeki ada basınca açılır
(function () {
  var cv = document.getElementById('cv'), ac = document.getElementById('cvAc');
  if (!cv || !ac) return;
  function aç() { if (cv.showModal) cv.showModal(); else cv.setAttribute('open', ''); cv.querySelector('.cv').scrollTop = 0; }
  ac.addEventListener('click', function (e) { e.preventDefault(); aç(); });
  cv.querySelector('.cv-kapat').addEventListener('click', function () { cv.close(); });
  cv.addEventListener('click', function (e) { if (e.target === cv) cv.close(); });
  cv.addEventListener('close', function () { if (location.hash === '#cv') history.replaceState(null, '', location.pathname + location.search); });
  if (location.hash === '#cv') aç();
})();

// En üste çık düğmesi: bir ekran aşağı inince görünür
(function () {
  var b = document.getElementById('yukari');
  if (!b) return;
  var guncelle = function () { b.classList.toggle('gorunur', window.scrollY > window.innerHeight * 0.8); };
  window.addEventListener('scroll', guncelle, { passive: true });
  guncelle();
  b.addEventListener('click', function () {
    var az = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: az ? 'auto' : 'smooth' });
  });
})();

// Logo boyutlama: geniş ve kare logolar aynı görsel ağırlıkta görünsün (alan sabit, yükseklik sınırlı)
function logoBoyutla(img) {
  if (!img.naturalWidth) return;
  var cs = getComputedStyle(img.parentElement);
  var alan = parseFloat(cs.getPropertyValue('--alan')) || 2400, enfazla = parseFloat(cs.getPropertyValue('--enfazla')) || 30;
  var oran = img.naturalWidth / img.naturalHeight;
  img.style.height = Math.min(enfazla, Math.sqrt(alan / oran)).toFixed(1) + 'px';
}
(function () {
  function hepsi() { document.querySelectorAll('.s-logo img, .kart-logo img').forEach(logoBoyutla); }
  document.addEventListener('load', function (e) { if (e.target.matches && e.target.matches('.s-logo img, .kart-logo img')) logoBoyutla(e.target); }, true);
  hepsi();
  var z; window.addEventListener('resize', function () { clearTimeout(z); z = setTimeout(hepsi, 150); });
})();
