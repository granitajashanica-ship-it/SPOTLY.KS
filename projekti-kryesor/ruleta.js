var vendet = [
  { emri: "The Village", qyteti: "Ferizaj", kategoria: "qytet", cmimi: "5 - 15 €", lat: 42.3702, lng: 21.1553, foto: "images/the-village-2-1.jpg", pershkrimi: "Qendër moderne për kafe, ushqim dhe argëtim në Ferizaj.", maps: "https://maps.google.com/?q=The+Village+Ferizaj" },
  { emri: "Vali Ranch Resort", qyteti: "Gjilan", kategoria: "malore", cmimi: "10 - 25 €", lat: 42.4567, lng: 21.4822, foto: "images/vali-ranch-resort-is.jpg", pershkrimi: "Resort me natyrë të bukur, kalërim dhe restorant tradicional.", maps: "https://maps.google.com/?q=Vali+Ranch+Gjilan" },
  { emri: "Hija e Maleve", qyteti: "Prizren", kategoria: "malore", cmimi: "8 - 20 €", lat: 42.1925, lng: 20.8972, foto: "images/hijamaleve.jpg", pershkrimi: "Atmosferë e qetë malore me pamje të mrekullueshme.", maps: "https://maps.google.com/?q=Hija+e+Maleve+Prizren" },
  { emri: "Villa Guri i Kuq", qyteti: "Pejë", kategoria: "malore", cmimi: "10 - 20 €", lat: 42.6815, lng: 20.1723, foto: "images/villagurikuq.jpg", pershkrimi: "Shtëpiza relaksuese në bjeshkë, ideale për fundjavë.", maps: "https://maps.google.com/?q=Guri+i+Kuq+Peje" },
  { emri: "Gryka e Rugovës", qyteti: "Pejë", kategoria: "malore", cmimi: "Falas", lat: 42.6685, lng: 20.2211, foto: "images/gryka.jpg", pershkrimi: "Peizazh malor shumë i bukur në grykën e Rugovës.", maps: "https://maps.google.com/?q=Gryka+e+Rugoves+Peje" },
  { emri: "Parku i Gërmisë", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "Falas", lat: 42.6719, lng: 21.2111, foto: "images/germia-1.jpg", pershkrimi: "Park i madh për ecje, sport dhe ajër të pastër në Prishtinë.", maps: "https://maps.google.com/?q=Parku+i+Germise+Prishtine" }
];

var ngjyrat = ["#84CC16", "#162032", "#2DD4BF", "#1E293B", "#10B981", "#090D16"];
var listaAktuale = vendet;
var kendi = 0;

function vizatoRuleten() {
  var svg = document.getElementById("wheel-svg");
  var total = listaAktuale.length;
  var copa = 360 / total;
  var html = "";

  for (var i = 0; i < total; i++) {
    var start = (i * copa * Math.PI) / 180;
    var end = ((i + 1) * copa * Math.PI) / 180;
    var x1 = 50 + 50 * Math.cos(start);
    var y1 = 50 + 50 * Math.sin(start);
    var x2 = 50 + 50 * Math.cos(end);
    var y2 = 50 + 50 * Math.sin(end);
    var big = copa > 180 ? 1 : 0;

    var d = "M 50 50 L " + x1 + " " + y1 + " A 50 50 0 " + big + " 1 " + x2 + " " + y2 + " Z";
    html += '<path d="' + d + '" fill="' + ngjyrat[i % ngjyrat.length] + '" stroke="#060911" stroke-width="0.9"></path>';
  }

  svg.innerHTML = html;
}

function filtro() {
  var q = $("#qyteti").val();
  var k = $("#kategoria").val();

  var teFiltruar = vendet.filter(function (v) {
    if (q !== "te-gjitha" && v.qyteti !== q) return false;
    if (k !== "te-gjitha" && v.kategoria !== k) return false;
    return true;
  });

  listaAktuale = teFiltruar.length >= 2 ? teFiltruar : vendet;
  kendi = 0;
  document.getElementById("wheel-rotator").style.transform = "rotate(0deg)";
  vizatoRuleten();
}

function rrotullo() {
  var index = Math.floor(Math.random() * listaAktuale.length);
  var copa = 360 / listaAktuale.length;
  kendi = kendi + 360 * 3 + (360 - (index * copa + copa / 2));

  document.getElementById("wheel-rotator").style.transform = "rotate(" + kendi + "deg)";

  setTimeout(function () {
    var v = listaAktuale[index];
    $("#res-img").attr("src", v.foto);
    $("#res-emri").text(v.emri);
    $("#res-cmimi").text(v.cmimi);
    $("#res-qyteti").text(v.qyteti + " • " + (v.kategoria === "malore" ? "Resort Malor" : "Qytet"));
    $("#res-pershkrimi").text(v.pershkrimi);
    $("#res-maps").attr("href", v.maps);
  }, 2800);
}

$(document).ready(function () {
  $("#viti").text(new Date().getFullYear());
  vizatoRuleten();

  $("#qyteti, #kategoria").on("change", filtro);
  $("#btn-rrotullo, #wheel-rotator").on("click", rrotullo);
});
function llogaritDistancen(lat1, lon1, lat2, lon2) {
  var R = 6371;
  var dLat = ((lat2 - lat1) * Math.PI) / 180;
  var dLon = ((lon2 - lon1) * Math.PI) / 180;
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

function shfaqTabelen(lista) {
  var html = "";
  for (var i = 0; i < lista.length; i++) {
    html +=
      "<tr><td>" +
      lista[i].emri +
      "</td><td>" +
      lista[i].qyteti +
      "</td><td>" +
      (lista[i].distanca ? lista[i].distanca + " km" : "-") +
      "</td></tr>";
  }
  document.getElementById("tabela-trupi").innerHTML = html;
}

$(document).ready(function () {
  shfaqTabelen(vendet);

  $("#btn-gps").on("click", function () {
    if (!navigator.geolocation) {
      $("#gps-msg").text("Shfletuesi nuk e mbështet GPS-in.");
      return;
    }
    $("#gps-msg").text("Duke gjetur lokacionin...");
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        var meDist = vendet
          .map(function (v) {
            return {
              emri: v.emri,
              qyteti: v.qyteti,
              distanca: llogaritDistancen(
                pos.coords.latitude,
                pos.coords.longitude,
                v.lat,
                v.lng
              )
            };
          })
          .sort(function (a, b) {
            return a.distanca - b.distanca;
          });
        shfaqTabelen(meDist);
        $("#gps-msg").text("U llogaritën distancat reale!");
      },
      function () {
        $("#gps-msg").text("Nuk u lejua lokacioni.");
      }
    );
  });
  
});