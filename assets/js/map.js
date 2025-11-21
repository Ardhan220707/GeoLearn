/* map.js - basic Leaflet map using markers from window.GeoData */
document.addEventListener('DOMContentLoaded', function(){
  // basic map setup
  var map = L.map('map').setView([-2.5, 118.0], 4);

  // OpenStreetMap tile
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  // markers
  const db = window.GeoData || {};
  for (const key in db){
    const p = db[key];
    const marker = L.marker([p.lat, p.lon]).addTo(map);
    marker.bindPopup('<b>'+key+'</b><br>'+p.ibukota).on('click', function(){
      // update side panel
     // update side panel
  document.getElementById('provinsi-title').innerText = key;
  document.getElementById('provinsi-info').innerText = p.deskripsi;

  // tampilkan data tambahan
  document.getElementById('provinsi-extra').innerHTML = `
    <div class="card shadow-sm border-0">
      <div class="card-body">
        <h4 class="card-title text-primary mb-3">📍 Informasi Provinsi</h4>
        <div class="list-group list-group-flush">
          <div class="list-group-item fs-5">
            <span class="fw-bold">🏛 Ibukota:</span> ${p.ibukota}
          </div>
          <div class="list-group-item fs-5">
            <span class="fw-bold">🍲 Makanan khas:</span> ${p.makanan_khas}
          </div>
          <div class="list-group-item fs-5">
            <span class="fw-bold">🎭 Budaya:</span> ${p.budaya}
          </div>
          <div class="list-group-item fs-5">
            <span class="fw-bold">⛰ Gunung terkenal:</span> ${p.gunung || '-'}
          </div>
        </div>
      </div>
    </div>
      `;

  // gambar
  if(p.ikon){
    document.getElementById('provinsi-image').innerHTML =
      '<img src="assets/img/provinsi/'+p.ikon+'" alt="'+key+'" class="img-fluid mt-2">';
  } else {
    document.getElementById('provinsi-image').innerHTML = '';
  }

  // link materi & quiz
  // document.getElementById('btn-materi').href = 'materi.html#' + encodeURIComponent(key);
  // document.getElementById('btn-quiz').href = 'quiz.html#' + encodeURIComponent(key);
    });
  }
});
