// --- ATTĒLU SLAIDERIS ---
const bildes = [
    "images/gruzijaslides.jpeg",
    "images/gruzijaslides2.webp",
    "images/gruzija2.jpeg"
];

let pasreizejaisIndekss = 0;

const slaideraBilde = document.getElementById("slider-img");
const punkti = document.querySelectorAll(".dot");

const visasBultas = document.querySelectorAll(".arrow");
let kreisaBulta = null;
let labaBulta = null;

visasBultas.forEach(bulta => {
    if (bulta.textContent.includes("←") || bulta.innerHTML.includes("8592")) {
        kreisaBulta = bulta;
    } else if (bulta.textContent.includes("→") || bulta.innerHTML.includes("8594")) {
        labaBulta = bulta;
    }
});

function atjaunotSlaideri() {
    if (slaideraBilde) {
        slaideraBilde.src = bildes[pasreizejaisIndekss];
    }
    
    punkti.forEach((punkts, indekss) => {
        if (indekss === pasreizejaisIndekss) {
            punkts.classList.add("active");
        } else {
            punkts.classList.remove("active");
        }
    });
}

// Klikšķis uz labās bultas
if (labaBulta) {
    labaBulta.addEventListener("click", () => {
        pasreizejaisIndekss++;
        if (pasreizejaisIndekss >= bildes.length) {
            pasreizejaisIndekss = 0;
        }
        atjaunotSlaideri();
    });
}

// Klikšķis uz kreisās bultas
if (kreisaBulta) {
    kreisaBulta.addEventListener("click", () => {
        pasreizejaisIndekss--;
        if (pasreizejaisIndekss < 0) {
            pasreizejaisIndekss = bildes.length - 1;
        }
        atjaunotSlaideri();
    });
}

// Klikšķis uz punktiņiem
punkti.forEach((punkts, indekss) => {
    punkts.addEventListener("click", () => {
        pasreizejaisIndekss = indekss;
        atjaunotSlaideri();
    });
});
// --- MARŠRUTU FILTRS ---
function filterRoutes(event) {
    if (event) event.preventDefault();
    const query = document.getElementById('route-search').value.toLowerCase().trim();
    const routes = document.querySelectorAll('.tour-row');

    routes.forEach(route => {
        const text = route.textContent.toLowerCase();
        if (text.includes(query)) {
            route.style.display = 'flex';
        } else {
            route.style.display = 'none';
        }
    });
}// --- MARŠRUTU FILTRS ---
function filterRoutes(event) {
    if (event) event.preventDefault();
    const query = document.getElementById('route-search').value.toLowerCase().trim();
    const routes = document.querySelectorAll('.tour-row');

    routes.forEach(route => {
        const text = route.textContent.toLowerCase();
        if (text.includes(query)) {
            route.style.display = 'flex';
        } else {
            route.style.display = 'none';
        }
    });
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
// Google Translate inicializācija (LV, RU, EN)
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'lv',
        includedLanguages: 'lv,ru,en',
        autoDisplay: false
    }, 'google_translate_element');
}

// Ielādē Google Translate skriptu automātiski visās lapās
(function() {
    const gtScript = document.createElement('script');
    gtScript.type = 'text/javascript';
    gtScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(gtScript);
})();

// Pārslēdz valodu, uzspiežot uz LV / RU / EN pogām
function changeLanguage(lang) {
    if (lang === 'lv') {
        // Atgriež oriģinālo latviešu valodu
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=." + window.location.hostname;
        window.location.reload();
        return;
    }

    const selectField = document.querySelector(".goog-te-combo");
    if (selectField) {
        selectField.value = lang;
        selectField.dispatchEvent(new Event("change"));
    }
}