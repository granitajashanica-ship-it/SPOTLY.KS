const vendet = [
  { emri: "Parku i Gërmisë", qyteti: "Prishtinë", kategoria: "malore", cmimi: "Falas", img: "images/germia-1.jpg", desc: "Mushkëritë e gjelbra të Prishtinës — hapësirë ideale për ecje në natyrë, vrapim, piknik dhe ajër të pastër.", maps: "https://maps.google.com/?q=Parku+i+Germise+Prishtine", lat: 42.6694, lng: 21.1965 },
  { emri: "Ysabel Society", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "10 - 15 €", img: "images/ysabel.jpg", desc: "Restorant dhe lounge modern në zemër të Pejtonit me kokteje artizanale dhe atmosferë elegante.", maps: "https://www.google.com/maps/place/Ysabel+Society/@42.6570867,21.1513045,18.83z", lat: 42.6570, lng: 21.1520 },
  { emri: "Soma Book Station", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "6 - 14 €", img: "images/soma.jpg", desc: "Ikonë e jetës urbane në Prishtinë ku librat, muzika retro dhe makiatoja e përsosur bashkohen.", maps: "https://maps.google.com/?q=Soma+Book+Station+Prishtine", lat: 42.6611, lng: 21.1636 },
  { emri: "Menam Restaurant", qyteti: "Lipjan", kategoria: "qytet", cmimi: "5 - 14 €", img: "images/menam.jpg", desc: "Restorant modern në Lipjan me ushqim të shijshëm tradicional dhe ndërkombëtar.", maps: "https://www.google.com/maps/place/MENAM+Restaurant+%26+Steak+House/@42.5188343,21.1196564,17z", lat: 42.5188, lng: 21.1222 },
  { emri: "Ujëvara e Drinit të Bardhë", qyteti: "Pejë", kategoria: "malore", cmimi: "0 - 10 €", img: "images/ujvara.jpg", desc: "Ujëvarë spektakolare natyrore në Radac pranë Pejës – destinacion perfekt për freski dhe ecje.", maps: "https://www.google.com/maps/search/?api=1&query=Ujevara+e+Drinit+te+Bardhe+Radac+Peje", lat: 42.7376, lng: 20.3029 },
  { emri: "Biblioteka Kombëtare", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "Falas", img: "images/bibloteka.jpg", desc: "Ndërtesa më ikonike arkitekturore e Prishtinës me 99 kupola të bardha — qendër e dijes dhe kulturës.", maps: "https://www.google.com/maps/search/?api=1&query=Biblioteka+Kombetare+e+Kosoves+Prishtine", lat: 42.6573, lng: 21.1623 },
  { emri: "Restorant Marash", qyteti: "Prizren", kategoria: "qytet", cmimi: "10 - 22 €", img: "images/restorantmarash.jpg", desc: "Shijoni ushqimin tradicional nën hijen e rrapit shekullor buzë lumit Lumbardh në Prizren.", maps: "https://www.google.com/maps/search/?api=1&query=Restorant+Marashi+Prizren", lat: 42.2089, lng: 20.7448 },
  { emri: "Restorant Liburnia", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "10 - 22 €", img: "images/liburnia-restaurant.jpg", desc: "Oborr otoman me lule, dekorime antike dhe gatime autoktone në zemër të Prishtinës së Vjetër.", maps: "https://www.google.com/maps/search/?api=1&query=Restorant+Liburnia+Prishtine", lat: 42.6683, lng: 21.1662 },
  { emri: "Bazaar of Peja (Çarshia e Gjatë)", qyteti: "Pejë", kategoria: "qytet", cmimi: "2 - 10 €", img: "images/pazaripejes.jpg", desc: "Çarshia e Gjatë është zemra historike e Pejës me dyqane artizanale, bizhuteri e kafe tradicionale.", maps: "https://www.google.com/maps/search/?api=1&query=Carshia+e+Gjate+Peje", lat: 42.6593, lng: 20.2887 },
  { emri: "Katedralja Nënë Tereza", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "1 €", img: "images/katedralja.jpg", desc: "Katedrale madhështore në zemër të Prishtinës me ashensor në kullën e kambanës për pamje 360°.", maps: "https://www.google.com/maps/search/?api=1&query=Katedralja+Nene+Tereza+Prishtine", lat: 42.6562, lng: 21.1586 },
  { emri: "LULU'S coffee & wine", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "4 - 12 €", img: "images/lulu.jpg", desc: "Hapësirë tejet estetike dhe komode – kafe ditore e përsosur dhe mbrëmje me pije artizanale.", maps: "https://www.google.com/maps/search/?api=1&query=LULU'S+coffee+%26+wine+Prishtine", lat: 42.6598, lng: 21.1610 },
  { emri: "Restorant Orchide", qyteti: "Ferizaj", kategoria: "qytet", cmimi: "10 - 24 €", img: "images/orchide.jpg", desc: "Elegancë gourmet dhe shërbim elitar me pjata mesdhetare e pjekje speciale në Ferizaj.", maps: "https://maps.google.com/?q=Restorant+Orchide+Ferizaj", lat: 42.3702, lng: 21.1553 },
  { emri: "Restorant Sinia", qyteti: "Mitrovicë", kategoria: "qytet", cmimi: "8 - 18 €", img: "images/sinia.jpg", desc: "Pamje mahnitëse mbi liqenin akumulues të Mitrovicës me terasë mbi ujë e specialitete skare.", maps: "https://maps.google.com/?q=Restorant+Sinia+Mitrovice", lat: 42.8914, lng: 20.8660 },
  { emri: "Aura Concept", qyteti: "Pejë", kategoria: "qytet", cmimi: "2.5 - 6 €", img: "images/aura.jpg", desc: "Concept bar & lounge elegant në Pejë me dizajn bashkëkohor dhe kafe artizanale cilësore.", maps: "https://maps.google.com/?q=Aura+Concept+Peje", lat: 42.6601, lng: 20.2912 },
  { emri: "Villa Guri i Kuq", qyteti: "Rugovë", kategoria: "malore", cmimi: "12 - 28 €", img: "images/villagurikuq.jpg", desc: "Destinacion magjepsës malor në Bogë të Rugovës me shtëpiza druri e pamje mbi bjeshkë.", maps: "https://maps.google.com/?q=Villa+Guri+i+Kuq+Boge+Rugove", lat: 42.7575, lng: 20.0686 },
  { emri: "TARTINE", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "5 - 10 €", img: "images/tartine.jpg", desc: "Koncepti 'deli & bistro', ambient minimalist, brunch e ëmbëlsira artizanale në Prishtinë.", maps: "https://maps.google.com/?q=Tartine+Deli+Prishtine", lat: 42.6584, lng: 21.1565 },
  { emri: "Shpella e Gadimes", qyteti: "Lipjan", kategoria: "malore", cmimi: "3 - 6 €", img: "images/shpella.jpg", desc: "Monument i rrallë natyror gjeologjik i mbushur me aragonite dhe kristale mermeri mijëravjeçare.", maps: "https://maps.google.com/?q=Shpella+e+Gadimes+Lipjan", lat: 42.4783, lng: 21.2019 },
  { emri: "Qyteza Historike e Janjevës", qyteti: "Lipjan", kategoria: "qytet", cmimi: "4 - 10 €", img: "images/janjeva.jpg", desc: "Qytezë mesjetare e njohur për minierat e argjendit, arkitekturën e vjetër dhe traditën e zejtarisë.", maps: "https://maps.google.com/?q=Janjeve+Lipjan", lat: 42.5761, lng: 21.2531 },
  { emri: "Hija e Maleve Restaurant", qyteti: "Ferizaj", kategoria: "malore", cmimi: "8 - 18 €", img: "images/hijamaleve.jpg", desc: "Restorant tradicional në fshatin malor Jezerc me pamje panoramike nga malet dhe qyteti i Ferizajt.", maps: "https://maps.google.com/?q=Hija+e+Maleve+Jezerc+Ferizaj", lat: 42.3622, lng: 21.0314 },
  { emri: "Tiffany Brezovica", qyteti: "Brezovicë", kategoria: "malore", cmimi: "9 - 22 €", img: "images/tiffany.jpg", desc: "Restorant i famshëm alpin në qendrën turistike të Brezovicës, me oxhak të ngrohtë dhe pamje nga malet.", maps: "https://maps.google.com/?q=Tiffany+Brezovica", lat: 42.1831, lng: 21.0322 },
  { emri: "SOHO CAFFE & Lounge Suharekë", qyteti: "Suharekë", kategoria: "qytet", cmimi: "2.5 - 6 €", img: "images/soho.jpg", desc: "Lounge modern në qendër të Suharekës me kafe të shkëlqyer, koktejle dhe terasë të gjallë.", maps: "https://maps.google.com/?q=SOHO+CAFFE+Lounge+Suhareke", lat: 42.3586, lng: 20.8250 },
  { emri: "Stone Castle Vineyards & Winery", qyteti: "Rahovec", kategoria: "qytet", cmimi: "10 - 25 €", img: "images/rahovec.jpg", desc: "Një nga kantinat më të mëdha private të verës në Evropë me bodrume historike dhe degustim verërash.", maps: "https://maps.google.com/?q=Stone+Castle+Vineyards+Winery+Rahovec", lat: 42.3989, lng: 20.6417 },
  { emri: "Restorant Kalaja & Gryka e Kaçanikut", qyteti: "Kaçanik", kategoria: "qytet", cmimi: "6 - 15 €", img: "images/kalaja.jpg", desc: "Ushqim tradicional shqiptar buzë lumit Lepenc pranë mureve historike të Kalasë së Kaçanikut.", maps: "https://maps.google.com/?q=Kalaja+e+Kacanikut+Kacanik", lat: 42.2314, lng: 21.2581 },
  { emri: "Hotel & Restorant Trofta Istog", qyteti: "Istog", kategoria: "malore", cmimi: "9 - 24 €", img: "images/trofta.jpg", desc: "Ikonë kombëtare e gastronomisë — shijoni troftën e famshme të Istogut mbi burimin e kristaltë.", maps: "https://maps.google.com/?q=Hotel+Restorant+Trofta+Istog", lat: 42.7808, lng: 20.4875 },
  { emri: "Casa Mia Fushë Kosovë", qyteti: "Fushë Kosovë", kategoria: "qytet", cmimi: "5 - 18 €", img: "images/casa.jpg", desc: "Ambient modern dhe i ngrohtë në zemër të Fushë Kosovës për pica artizanale e pasta italiane.", maps: "https://maps.google.com/?q=Casa+Mia+Fushe+Kosove", lat: 42.6331, lng: 21.0958 },
  { emri: "Restorant Gryka e Deçanit", qyteti: "Deçan", kategoria: "malore", cmimi: "6 - 18 €", img: "images/gryka.jpg", desc: "Ushqime tradicionale të freskëta dhe skarë buzë lumit Lumbardh, në zemër të Grykës së Deçanit.", maps: "https://maps.google.com/?q=Restaurant+Gryka+e+Decanit", lat: 42.5486, lng: 20.2664 },
  { emri: "Kështjella e Vuçakut", qyteti: "Drenas", kategoria: "malore", cmimi: "Falas", img: "images/KalajaVuçakut.jpg", desc: "Lokalitet arkeologjik dhe historik i vendosur mbi një kodër me pamje të gjerë të Drenicës.", maps: "https://maps.google.com/?q=Keshtjella+e+Vucakut+Drenas", lat: 42.6019, lng: 20.8244 },
  { emri: "Kalaja e Vushtrrisë", qyteti: "Vushtrri", kategoria: "qytet", cmimi: "Falas", img: "images/kalajavushtrris.jpg", desc: "Monument mesjetar në zemër të qytetit, me mure antike të restauruara dhe oborr për shëtitje.", maps: "https://maps.google.com/?q=Kalaja+e+Vushtrrise", lat: 42.8231, lng: 20.9675 },
  { emri: "Liqeni i Batllavës", qyteti: "Podujevë", kategoria: "malore", cmimi: "Falas", img: "images/batllava.jpg", desc: "Destinacioni kryesor për relaks buzë ujit në rajonin e Llapit – ideal për piknik dhe shëtitje.", maps: "https://maps.google.com/?q=Liqeni+i+Batllaves", lat: 42.8256, lng: 21.3094 },
  { emri: "Restaurant Konaku", qyteti: "Prizren", kategoria: "qytet", cmimi: "5 - 16 €", img: "images/konaku.jpg", desc: "Ambient autentik me dru e detaje të vjetra prizrenase mu në zonën historike afër Shatërvanit.", maps: "https://maps.google.com/?q=Restaurant+Konaku+Prizren", lat: 42.2094, lng: 20.7408 },
  { emri: "Prishtina Mall", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/prishtinamall.jpg", desc: "Qendra më e madhe tregtare në rajon me mbi 200 brende, kinema moderne dhe zona lojërash.", maps: "https://maps.google.com/?q=Prishtina+Mall", lat: 42.5736, lng: 21.1328 },
  { emri: "Albi Mall", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/albi.jpg", desc: "Një nga qendrat tregtare më të frekuentuara në kryeqytet me Cineplexx, restorante dhe dyqane.", maps: "https://maps.google.com/?q=Albi+Mall+Prishtine", lat: 42.6347, lng: 21.1489 },
  { emri: "Galeria Shopping Mall", qyteti: "Prizren", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/galeria.jpg", desc: "Qendra kryesore tregtare në Prizren me brende ndërkombëtare, kinema dhe kënd lojërash.", maps: "https://maps.google.com/?q=Galeria+Shopping+Mall+Prizren", lat: 42.2261, lng: 20.7136 },
  { emri: "Muzeu Kombëtar i Kosovës", qyteti: "Prishtinë", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/muzeu.jpg", desc: "Institucioni më i rëndësishëm i trashëgimisë kulturore me figurinën 'Hyjnesha në Fron'.", maps: "https://maps.google.com/?q=Muzeu+Kombetar+i+Kosoves+Prishtine", lat: 42.6656, lng: 21.1642 },
  { emri: "The Village Shopping & Fun", qyteti: "Ferizaj", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/the-village-2-1.jpg", desc: "Destinacion modern për shopping, gastronomi dhe argëtim në Ferizaj.", maps: "https://maps.google.com/?q=The+Village+Shopping+%26+Fun+Ferizaj", lat: 42.3917, lng: 21.1589 },
  { emri: "Ujëvara e Mirushës", qyteti: "Klinë", kategoria: "malore", cmimi: "Hyrja Falas", img: "images/Ujevara_e_Mirushes.JPG", desc: "Kanion madhështor me 13 liqene dhe ujëvara të kristalta, perfekt për ecje në natyrë.", maps: "https://maps.google.com/?q=Ujevara+e+Mirushes", lat: 42.5228, lng: 20.5925 },
  { emri: "Abi Çarshia", qyteti: "Prizren", kategoria: "qytet", cmimi: "Hyrja Falas", img: "images/abiqarshia.jpg", desc: "Qendër tregtare moderne me dizajn të hapur që ndërthur stilin e çarshisë tradicionale.", maps: "https://maps.google.com/?q=Abi+Carshia+Prizren", lat: 42.2039, lng: 20.7278 },
  { emri: "Vali Ranch", qyteti: "Gjilan", kategoria: "malore", cmimi: "5 - 20 €", img: "images/vali-ranch-resort-is.jpg", desc: "Resort në natyrë me fermë kuajsh për kalërim, restorant tradicional dhe aktivitete familjare.", maps: "https://maps.google.com/?q=Vali+Ranch+Gjilan", lat: 42.4958, lng: 21.4875 },
  { emri: "Parku i Arinjve", qyteti: "Prishtinë", kategoria: "malore", cmimi: "1 - 3 €", img: "images/parkuarinjve.jpg", desc: "Strehimorja unike për arinjtë e murrmë të shpëtuar pranë Liqenit të Badovcit.", maps: "https://maps.google.com/?q=Bear+Sanctuary+Prishtina+Mramor", lat: 42.6339, lng: 21.2692 }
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