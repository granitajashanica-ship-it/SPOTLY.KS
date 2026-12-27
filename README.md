# SPOTLY.KS

## Përshkrimi i Projektit
**SPOTLY.KS** është një platformë ueb interaktive e dedikuar për eksplorimin e vendeve më të mira në Kosovë (kafene, restorante, pika turistike, natyrë dhe atraksione urbane) dhe planifikimin e daljeve me shoqëri. Përdoruesit mund të filtrojnë lokacionet sipas qytetit apo kategorisë, të shohin vendndodhjen e saktë përmes integrimit me **Google Maps**, dhe të organizojnë orarin e daljes së përbashkët.

Projekti është zhvilluar në kuadër të lëndës **Programimi në Ueb nga Ana e Klientit** (FIEK, Universiteti i Prishtinës).

---

## Ekipi dhe Rolet
* **Team Leader:** Granita Jashanica (`@granitajashanica-ship-it`) – Menaxhimi i repository-t, rishikimi (review) dhe aprovimi i Pull Requests.
* **Anëtare:** Eda Mekolli
* **Anëtare:** Elmedina (`@elmedina87`)
* **Anëtare:** Elmedina Shala (`@elmedinashala`)
* **Anëtare:** Fjolla Sherifi (`@fjollasherifi2-coder`)

**Mësimdhënësit / Mentorët:** Prof. Ass. Dr. Dhuratë Hyseni, Ass. MSc. Ariana Kadriu

---

## Struktura e Projektit
Projekti është i ndarë në dy pjesë kryesore:

* **`/projekti-kryesor`** – Implementimi klasik (HTML5, CSS3, JavaScript, jQuery & Google Maps):
  * `index.html` – Faqja kryesore (Eksploro)
  * `ruleta.html` – Ruleta interaktive dhe funksioni GPS "Near Me"
  * `planifiko.html` – Planifikuesi i udhëtimit dhe buxhetit
  * `propozo.html` – Forma për propozimin e vendeve të reja
  * `rreth-nesh.html` – Informata rreth platformës dhe FAQ
  * `kycu.html` – Faqja e kyçjes / profilit
  * `images/` – Imazhet e përdorura në projekt
* **`/projekti-react`** – Replikimi i njërit prej modulave/faqeve të projektit kryesor duke përdorur **React** dhe një UI library moderne (komponentë modularë, `props` dhe `state`).

---

## Teknologjitë dhe Kërkesat e Implementuara
* **HTML5:** Strukturë semantike (`header`, `nav`, `main`, `section`, `footer`), forma, tabela, SEO (`title`, `meta description`, `alt` për imazhe) dhe aksesueshmëri (`label` dhe navigim me tastierë).
* **CSS3:** Flexbox, CSS Grid, Box Model, gradientë, pseudo-klasa (`:hover`, `:focus`), animacione/tranzicione dhe dizajn responsiv për Desktop, Tablet dhe Mobile.
* **JavaScript & jQuery:** Manipulim i DOM-it, funksione moderne (`map`, `filter`, `reduce`, `setTimeout`), menaxhim i datave dhe stringjeve, validim i formave me mesazhe gabimi/suksesi dhe efekte interaktive me jQuery.
* **Google Maps:** Shfaqja interaktive e lokacioneve në Kosovë.
* **React + UI Library:** Ndërtim i bazuar në komponentë (`SpotCard`, `SpotModal`, `App`), menaxhim i gjendjes (`state`) dhe kalim i të dhënave (`props`).

---

## Menaxhimi i Projektit (GitHub)
Projekti menaxhohet përmes praktikave të mira të Git dhe GitHub:
* **Workflow:** Asnjë kod nuk bashkohet direkt në `main` pa kaluar përmes **Pull Request** dhe aprovimit nga Team Leader.
* **Kanban Board (GitHub Projects):** Detyrat organizohen në fazat `To Do` -> `In Progress` -> `Review` -> `Done`.
* **Shfletuesit e testuar:** Google Chrome, Microsoft Edge (dhe pajisje mobile/desktop).

---

## Si të ekzekutohet projekti lokalisht

### 1. Klonimi i repository-t
```bash
git clone [https://github.com/granitajashanica-ship-it/SPOTLY.KS.git](https://github.com/granitajashanica-ship-it/SPOTLY.KS.git)
cd SPOTLY.KS