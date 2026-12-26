const forma = document.getElementById("forma");
const emri = document.getElementById("emri");
const qyteti = document.getElementById("qyteti");
const bio = document.getElementById("bio");
const formaVendit = document.getElementById("formaVendit");
const vendiRi = document.getElementById("vendiRi");
const lista = document.getElementById("listaVendeve");


emri.value = localStorage.getItem("emri") || "Emri yt";
qyteti.value = localStorage.getItem("qyteti") || "Prishtinë";
bio.value = localStorage.getItem("bio") || "Më pëlqen të zbuloj vende të reja në Kosovë.";

let vendet = JSON.parse(localStorage.getItem("vendet")) || ["Soma Book Station", "Parku i Gërmisë"];


function shfaqProfilin() {
  document.getElementById("emriProfilit").textContent = emri.value;
  document.getElementById("qytetiProfilit").textContent = qyteti.value;
  document.getElementById("bioProfilit").textContent = bio.value;
  document.getElementById("avatari").textContent = emri.value[0].toUpperCase();
}


forma.addEventListener("submit", function (event) {
  event.preventDefault(); // mos e rifresko faqen

  emri.value = emri.value.trim();
  if (emri.value === "") {
    document.getElementById("mesazhi").textContent = "Shkruaj emrin.";
    return;
  }

  localStorage.setItem("emri", emri.value);
  localStorage.setItem("qyteti", qyteti.value);
  localStorage.setItem("bio", bio.value);

  shfaqProfilin();
  document.getElementById("mesazhi").textContent = "Ndryshimet u ruajtën.";
});


function shfaqVendet() {
  lista.innerHTML = ""; // fshi listën e vjetër
  document.getElementById("numri").textContent = vendet.length;

  for (const vendi of vendet) {
    const rreshti = document.createElement("li");
    rreshti.className = "vendi";
    rreshti.textContent = vendi;

    const butoni = document.createElement("button");
    butoni.className = "butoni-mini";
    butoni.textContent = "Fshi";
    butoni.addEventListener("click", function () {
      // mbaj të gjitha vendet, përveç këtij
      vendet = vendet.filter(v => v !== vendi);
      ruajVendet();
    });

    rreshti.appendChild(butoni);
    lista.appendChild(rreshti);
  }
}

function ruajVendet() {
  localStorage.setItem("vendet", JSON.stringify(vendet)); // nga listë në tekst
  shfaqVendet();
}


formaVendit.addEventListener("submit", function (event) {
  event.preventDefault();

  const vendi = vendiRi.value.trim();

  if (vendi !== "" && !vendet.includes(vendi)) {
    vendet.push(vendi);
    ruajVendet();
  }
  vendiRi.value = "";
});


shfaqProfilin();
shfaqVendet();