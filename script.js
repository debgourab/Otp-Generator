let currentOTP = "";
let timer;
let timeLeft = 30;

function generateOTP() {
    clearInterval(timer);
    timeLeft = 30;

    // Generate OTP (first digit not 0)
    currentOTP = Math.floor(Math.random() * 9) + 1 + "";

    for (let i = 0; i < 5; i++) {
        currentOTP += Math.floor(Math.random() * 10);
    }

    document.getElementById("otp").innerText = currentOTP;
    document.getElementById("result").innerText = "";

    startTimer();
}

function startTimer() {
    document.getElementById("timer").innerText = `Valid for: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Valid for: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            currentOTP = "";
            document.getElementById("otp").innerText = "Expired";
        }
    }, 1000);
}

function copyOTP() {
    if (!currentOTP) {
        alert("Generate OTP first!");
        return;
    }

    navigator.clipboard.writeText(currentOTP);
    alert("OTP copied!");
}

function verifyOTP() {
    let userInput = document.getElementById("userInput").value;

    if (!currentOTP) {
        document.getElementById("result").innerText = "OTP expired!";
        return;
    }

    if (userInput === currentOTP) {
        document.getElementById("result").innerText = "✅ OTP Verified!";
    } else {
        document.getElementById("result").innerText = "❌ Invalid OTP";
    }
}