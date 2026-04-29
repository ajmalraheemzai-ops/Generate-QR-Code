const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;

// Generate button
generateBtn.addEventListener('click', () => {
    if (qrText.value.trim() === "") {
        alert("Please enter text or URL");
        return;
    }
    generateQRCode();
});

// Size change
sizes.addEventListener('change', (e) => {
    size = e.target.value;
    if (qrText.value.trim() !== "") {
        generateQRCode();
    }
});

// Download QR
downloadBtn.addEventListener('click', () => {
    const img = document.querySelector('.qr-body img');
    const canvas = document.querySelector('canvas');

    if (img) {
        downloadBtn.href = img.src;
    } else if (canvas) {
        downloadBtn.href = canvas.toDataURL();
    } else {
        alert("Generate a QR code first!");
    }
});

// Generate QR
function generateQRCode() {
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: qrText.value,
        width: size,
        height: size,
        colorDark: "#000000",
        colorLight: "#ffffff",
    });
}