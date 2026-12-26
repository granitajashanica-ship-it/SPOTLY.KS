const cities = {
  "Prishtinë": {
    cafe:     { name: "Soma Book Station", price: 3 },
    activity: { name: "Parku i Gërmisë", price: 0 },
    food:     { name: "Restorant Liburnia", price: 12 }
  },
  "Prizren": {
    cafe:     { name: "Kafe në Shadërvan", price: 2 },
    activity: { name: "Kalaja e Prizrenit", price: 0 },
    food:     { name: "Besimi Beska", price: 10 }
  },
  "Pejë": {
    cafe:     { name: "Kafe në Çarshinë e Gjatë", price: 2 },
    activity: { name: "Ujëvara e Drinit të Bardhë", price: 0 },
    food:     { name: "Restorant tradicional në Pejë", price: 11 }
  },
  "Rugovë": {
    cafe:     { name: "Kafe në Grykën e Rugovës", price: 2 },
    activity: { name: "Shëtitje në Grykën e Rugovës", price: 0 },
    food:     { name: "Villa Guri i Kuq", price: 14 }
  },
  "Gjakovë": {
    cafe:     { name: "Kafe në Çarshinë e Madhe", price: 2 },
    activity: { name: "Shëtitje në Çarshinë e Madhe", price: 0 },
    food:     { name: "Hani i Haraçisë", price: 11 }
  },
  "Ferizaj": {
    cafe:     { name: "Kafe në qendër të Ferizajt", price: 2 },
    activity: { name: "Shëtitje në sheshin e Ferizajt", price: 0 },
    food:     { name: "Restorant Orchide", price: 13 }
  },
  "Mitrovicë": {
    cafe:     { name: "Kafe në qendër të Mitrovicës", price: 2 },
    activity: { name: "Shëtitje buzë liqenit", price: 0 },
    food:     { name: "Restorant Sinia", price: 11 }
  },
  "Brezovicë": {
    cafe:     { name: "Çaj i ngrohtë në Brezovicë", price: 3 },
    activity: { name: "Shëtitje në natyrë në Brezovicë", price: 0 },
    food:     { name: "Pine Resort", price: 20 }
  }
};

const people = { solo: 1, cift: 2, shoke: 4, familje: 4 };

const schedules = {
  kafe:    [["16:00", "cafe"], ["17:00", "activity"]],
  gjysme:  [["14:00", "cafe"], ["15:30", "activity"], ["18:00", "food"]],
  plot:    [["10:00", "cafe"], ["11:30", "activity"], ["14:00", "food"], ["17:00", "dessert"]],
  mbremje: [["19:00", "food"], ["21:30", "evening"]]
};


const form = document.getElementById("forma");
const citySelect = document.getElementById("qyteti");
const budgetInput = document.getElementById("buxheti");
const budgetValue = document.getElementById("vleraBuxhetit");
const tips = document.getElementById("keshillat");
const result = document.getElementById("rezultati");
const stopsList = document.getElementById("stops");
const copyBtn = document.getElementById("kopjo-butoni");

let planText = ""; 

for (const cityName in cities) {
  const option = document.createElement("option");
  option.textContent = cityName;
  citySelect.appendChild(option);
}


function showBudget() {
  budgetValue.textContent = budgetInput.value + " €";
}

budgetInput.addEventListener("input", showBudget);
showBudget();


function getPlace(type, city, company) {
  if (type === "dessert") {
    return { name: "Ëmbëlsirë në " + city, price: 3 };
  }

  if (type === "evening") {
    // Familjet me fëmijë nuk i dërgojmë në bar
    if (company === "familje") {
      return { name: "Akullore në " + city, price: 2 };
    }
    return { name: "Bar në " + city, price: 6 };
  }

  return cities[city][type];
}


function createPlan(city, budget, duration, company) {
  const persons = people[company];
  const stops = [];
  const skipped = [];
  let total = 0;

  for (const [time, type] of schedules[duration]) {
    let place = getPlace(type, city, company);

    // Nëse restoranti e kalon buxhetin, provo diçka më të lirë
    if (type === "food" && total + place.price * persons > budget) {
      place = { name: "Burek ose qebapa në " + city, price: 4 };
    }

    const cost = place.price * persons;

    if (total + cost <= budget) {
      total = total + cost;
      stops.push({ time: time, name: place.name, cost: cost });
    } else {
      skipped.push(place.name);
    }
  }

  return { stops: stops, skipped: skipped, total: total };
}


function showPlan(plan, city, budget, notes) {
  const title = "Udhëtimi në " + city + " (" + budget + " €)";
  document.getElementById("rezultati-titulli").textContent = title;

  stopsList.innerHTML = ""; // fshi planin e vjetër
  planText = title + "\n";

  for (const stop of plan.stops) {
    const price = stop.cost === 0 ? "Falas" : stop.cost + " €";

    const search = encodeURIComponent(stop.name + " " + city + " Kosovë");
    const mapLink = "https://www.google.com/maps/search/?api=1&query=" + search;

    const item = document.createElement("li");
    item.className = "stop";
    item.innerHTML = `
      <span class="stop-time">${stop.time}</span>
      <div>
        <h3>${stop.name}</h3>
        <a href="${mapLink}" target="_blank" rel="noopener">Hap në Google Maps</a>
      </div>
      <span class="stop-price">${price}</span>
    `;
    stopsList.appendChild(item);

    planText += stop.time + " - " + stop.name + " (" + price + ")\n";
  }

  const totalText = "Totali: " + plan.total + " € | Mbeten: " + (budget - plan.total) + " €";
  document.getElementById("total").textContent = totalText;
  planText += totalText;

  let message = "Çmimet janë të përafërta, për të gjithë grupin.";
  if (plan.skipped.length > 0) {
    message += " Nuk u futën në buxhet: " + plan.skipped.join(", ") + ".";
  }
  if (plan.stops.length === 0) {
    message = "Buxheti është i vogël për këtë grup. Rrite buxhetin ose zgjidh një kohëzgjatje tjetër.";
  }
  document.getElementById("mesazh").textContent = message;

  // textContent (jo innerHTML), sepse këtë tekst e shkruan përdoruesi
  document.getElementById("userNotes").textContent = notes ? "Preferencat e tua: " + notes : "";
  if (notes) {
    planText += "\nPreferencat: " + notes;
  }

  tips.hidden = true;
  result.hidden = false;
  copyBtn.textContent = "Kopjo planin";
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}


form.addEventListener("submit", function (event) {
  event.preventDefault(); // mos e rifresko faqen

  const city = citySelect.value;
  const budget = Number(budgetInput.value); // nga tekst në numër
  const duration = document.getElementById("kohezgjatja").value;
  const company = document.getElementById("njerezit").value;
  const notes = document.getElementById("notes").value.trim();

  const plan = createPlan(city, budget, duration, company);
  showPlan(plan, city, budget, notes);
});


copyBtn.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(planText);
    copyBtn.textContent = "U kopjua";
  } catch (error) {
    copyBtn.textContent = "Nuk u kopjua";
  }
});