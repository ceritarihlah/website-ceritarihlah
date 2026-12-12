// Skrip bersama slide sosmed Cerita Rihlah. Pasang di akhir <body>.
// 1. Tambah kaki (logo + nomor slide) ke tiap .slide yang belum punya .kaki.
//    Slide pertama memakai "Geser →"; ubah lewat atribut data-kanan="...".
// 2. Tambah hiasan gerbang di slide hijau (matikan dengan data-gerbang="tidak").
// 3. #n di URL = tampilkan hanya slide ke-n (dipakai render-slide.ps1).
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;

  slides.forEach((s, i) => {
    const hijau = s.classList.contains('slide--hijau');

    if (hijau && !s.querySelector('.gerbang') && s.dataset.gerbang !== 'tidak') {
      s.insertAdjacentHTML('afterbegin',
        '<svg class="gerbang" viewBox="0 0 40 40"><path d="M7 40V18a13 13 0 0 1 26 0v22" fill="none" stroke="#C9A35B" stroke-width="2.4"/></svg>');
    }

    if (!s.querySelector('.kaki')) {
      const kanan = s.dataset.kanan || (i === 0 ? 'Geser →' : (i + 1) + '/' + total);
      const garis = hijau ? '#F6EFE2' : '#1F4D3A';
      s.insertAdjacentHTML('beforeend',
        '<div class="kaki"><span class="logo"><svg viewBox="0 0 40 40">' +
        '<path d="M7 37V18a13 13 0 0 1 26 0v19" fill="none" stroke="' + garis + '" stroke-width="3"/>' +
        '<path d="M17.5 37 19 22h2l1.5 15z" fill="#C9A35B"/></svg>Cerita Rihlah</span>' +
        '<span>' + kanan + '</span></div>');
    }
  });

  const n = parseInt(location.hash.slice(1), 10);
  if (n) {
    document.body.classList.add('render');
    slides.forEach((s, i) => { s.style.display = (i + 1 === n) ? 'flex' : 'none'; });
  }
})();
