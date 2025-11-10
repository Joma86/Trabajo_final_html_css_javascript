//Primero: Pedir al navegador que nos localice
let options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximunAge: 0
}

if(navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        success, 
        error, 
        options
    )
} else {
    alert("Los servicios de geolocalización no están disponibles")
}

function success(position) {
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude; //38.268325/-0.689446

    let map = L.map('map', {
        center: [latitude, longitude],
        zoom: 14
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'mi openStreetMap'}).addTo(map)

    let control = L.Routing.control({
        waypoints:[
            L.latLng(latitude, longitude),
            L.latLng(38.302292, -0.869398)
        ],
        language: 'es'

    }).addTo(map);
}

function error() {
    let map = L.map('map', {
        center: [38.302292, -0.869398],
        zoom: 14
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution:'mi openStreetMap'}).addTo(map)
}