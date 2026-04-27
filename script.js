let qrTimerInterval = null;
let currentAmount = null;

function generateQR() {
    const amount = document.getElementById("amount").value;
    const qrImage = document.getElementById("qrImage");
    const timerDisplay = document.getElementById("timerDisplay");
    const generateBtn = document.getElementById("generateBtn");

    // 🔒 CONSTANT SHOP DETAILS
    const UPI_ID = "8073435436@ybl";
    const SHOP_NAME = "My Shop";

    if (!amount || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    currentAmount = amount;

    const upiLink =
        `upi://pay?pa=${UPI_ID}&pn=${SHOP_NAME}&am=${amount}&cu=INR`;

    const qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" +
        encodeURIComponent(upiLink);

    qrImage.src = qrURL;
    qrImage.style.display = "block";
    qrImage.style.opacity = "1";
    qrImage.style.cursor = "default";
    qrImage.style.pointerEvents = "auto";
    generateBtn.style.display = "none";
    timerDisplay.style.display = "block";
    
    // Clear expired state
    document.getElementById("expiredOverlay").style.display = "none";
    document.getElementById("expiredMessage").style.display = "none";
    document.getElementById("regenerateBtn").style.display = "none";

    // Clear any existing timer
    if (qrTimerInterval) {
        clearInterval(qrTimerInterval);
    }

    // Start 60-second countdown
    let timeRemaining = 60;
    document.getElementById("timer").textContent = timeRemaining;

    qrTimerInterval = setInterval(() => {
        timeRemaining--;
        document.getElementById("timer").textContent = timeRemaining;

        if (timeRemaining <= 0) {
            clearInterval(qrTimerInterval);
            // Expire the QR code
            expireQRCode();
        }
    }, 1000);
}

function expireQRCode() {
    const qrImage = document.getElementById("qrImage");
    const timerDisplay = document.getElementById("timerDisplay");
    const expiredOverlay = document.getElementById("expiredOverlay");
    const expiredMessage = document.getElementById("expiredMessage");
    const generateBtn = document.getElementById("generateBtn");
    const regenerateBtn = document.getElementById("regenerateBtn");
    const amount = document.getElementById("amount");

    // Hide timer
    timerDisplay.style.display = "none";

    // Show expired state
    qrImage.style.opacity = "0.3";
    qrImage.style.cursor = "not-allowed";
    qrImage.style.pointerEvents = "none";
    expiredOverlay.style.display = "flex";
    expiredMessage.style.display = "block";
    generateBtn.style.display = "none";
    regenerateBtn.style.display = "block";
    amount.disabled = false;
}

function regenerateQR() {
    // Clear expired state
    document.getElementById("expiredOverlay").style.display = "none";
    document.getElementById("expiredMessage").style.display = "none";
    document.getElementById("regenerateBtn").style.display = "none";
    document.getElementById("generateBtn").style.display = "none";
    
    // Generate new QR with the same amount
    generateQR();
}




