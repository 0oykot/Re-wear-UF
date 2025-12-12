function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  const hamburger = document.querySelector(".hamburger");

  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    hamburger.textContent = "✖";
    } else {
      hamburger.textContent = "☰";
  }
}

// Denna kod gör att en popup kommer upp vid kontankt när man skickat in en begäran/förfrågan.

const form = document.getElementById("contactForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  popup.style.display = "flex"; // Visar popup
  form.reset(); // Rensar formuläret
});


function closePopup() {
  popup.style.display = "none"; // dölj popup
}

const text = "Ge kläder nytt liv 🌱";
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById("heroText").textContent += text.charAt(i);
    i++;
    setTimeout(typing, 100);
  }
}

//Detta gör att det fadar in när man scrollar på webbsidan

const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
  threshold: 0.2, //20% av elementet syns
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      return;
      } else {
        entry.target.classList.add('visible');
        appearOnScroll.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});