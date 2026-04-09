// Zmiana tekstu
function zmienTekst() {
    document.getElementById("tekst").innerHTML = "Strona jest interaktywna 🔥";
}



// Włącz darkmode
function darkMode() {
    document.body.classList.add("dark");
}

// Włącz light mode
function lightMode() {
    document.body.classList.remove("dark");
}
function darkMode() {
    document.body.classList.add("dark");
}

function lightMode() {
    document.body.classList.remove("dark");
}



const images = document.querySelectorAll("img");

images.forEach(img => {
    img.addEventListener("click", () => {
        document.getElementById("lightbox").style.display = "flex";
        document.getElementById("lightbox-img").src = img.src;
    });
});

function zamknij() {
    document.getElementById("lightbox").style.display = "none";
}


const elements = document.querySelectorAll(".anim");

function checkScroll() {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);

if (tekst.includes("p26")) {
    document.getElementById("p26").scrollIntoView({ behavior: "smooth" });
}


const searchInput = document.getElementById('search');
const tanks = document.querySelectorAll('.tank');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();

  tanks.forEach(tank => {
    const name = tank.querySelector('h3').textContent.toLowerCase();
    if (name.includes(query)) {
      tank.style.display = 'block';
    } else {
      tank.style.display = 'none';
    }
  });
});

// Przykład użycia ID po kliknięciu
tanks.forEach(tank => {
  tank.addEventListener('click', () => {
    const tankId = tank.getAttribute('data-id');
    alert(Wybrano czołg o ID: ${tankId});
  });
});




