const validateBtn = document.getElementById("validateBtn");
const codeInput = document.getElementById("codeInput");
const errorMsg = document.getElementById("errorMsg");

const vpsSection = document.getElementById("vpsSection");
const paymentSection = document.getElementById("paymentSection");

const vpsData = document.getElementById("vpsData");
const vpsGuide = document.getElementById("vpsGuide");

// 🔐 TON CODE SECRET (change-le quand tu veux)
const SECRET_CODE = "92741";

// Récupérer VPN choisi
const urlParams = new URLSearchParams(window.location.search);
const vpnType = urlParams.get("vpn");

// Validation du code
validateBtn.onclick = () => {

    if (codeInput.value === SECRET_CODE) {

        paymentSection.classList.add("hidden");
        vpsSection.classList.remove("hidden");

        showVPS();

    } else {
        errorMsg.classList.remove("hidden");
    }
};


// Affichage VPS selon VPN
function showVPS() {

    if (vpnType === "dark") {
        vpsData.innerText = "IP: 102.45.67.89\nPort: 22\nUser: darkvpn\nPass: 12345";
        vpsGuide.innerText = "Ouvrez Dark Tunnel → SSH → Entrez IP, User, Password → Connectez.";

    } else if (vpnType === "http") {
        vpsData.innerText = "IP: 185.22.44.11\nPort: 80\nUser: httpvpn\nPass: 54321";
        vpsGuide.innerText = "Dans HTTP Custom → SSH → Entrez les informations → Connect.";

    } else if (vpnType === "socks") {
        vpsData.innerText = "IP: 91.200.10.5\nPort: 1080\nUser: socksvpn\nPass: 77777";
        vpsGuide.innerText = "Dans SocksIP → Configurez SOCKS → Entrez IP et Port.";

    } else if (vpnType === "link") {
        vpsData.innerText = "IP: 154.72.18.9\nPort: 443\nUser: linkvpn\nPass: 99999";
        vpsGuide.innerText = "Dans LinkLayer → Import config → Entrez les données.";

    } else {
        vpsData.innerText = "VPN non reconnu.";
    }
}