google.visualization.events.addListener(window, 'render', () => {
  const container = document.getElementById('container');
  container.innerHTML = '<div id="map" style="width:100%; height:100%;"></div>';

  // Load Leaflet
  const leafletScript = document.createElement('script');
  leafletScript.src = 'https://unpkg.com/leaflet@1.9.3/dist/leaflet.js';
  leafletScript.onload = initMap;
  document.head.appendChild(leafletScript);

  const leafletCSS = document.createElement('link');
  leafletCSS.rel = 'stylesheet';
  leafletCSS.href = 'https://unpkg.com/leaflet@1.9.3/dist/leaflet.css';
  document.head.appendChild(leafletCSS);

  function initMap() {
    const map = L.map('map').setView([20.5937, 78.9629], 4); // India center
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    fetch('MINIGEO.geojson')
      .then(res => res.json())
      .then(data => {
        L.geoJSON(data, {
          style: {
            color: '#007bff',
            weight: 2,
            fillColor: '#90cdf4',
            fillOpacity: 0.5
          }
        }).addTo(map);
      })
      .catch(err => {
        console.error('Error loading GeoJSON:', err);
        container.innerHTML = 'Failed to load GeoJSON file.';
      });
  }
});
