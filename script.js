const btn = document.getElementById("enterBtn");
const text = document.getElementById("welcomeText");
const loader = document.getElementById("loader");

btn.addEventListener("click", () => {

    // Animation du texte
    text.classList.add("show");

    // Cacher bouton
    btn.style.display = "none";

    // Montrer chargement
    loader.classList.remove("hidden");

    // Après 3 secondes → page suivante
    setTimeout(() => {
        window.location.href = "vpn.html";
    }, 3000);

});