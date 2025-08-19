let token = window.cookieStore.get("accessToken");

if (token) {
    window.location.href = "/index"
}


const otpForm = document.getElementById('otpForm');
const successMessage = document.getElementById('successMessage');
const emailInput = document.getElementById('email');
const otpInput = document.getElementById('otp');
const timer = document.getElementById('timer');
const resendBtn = document.getElementById('resendBtn');
const emailFormNEW = document.querySelector(".emailForm");

let countdownInterval;
let timeLeft = 120; // 2 minutes in seconds

// Email form submission
emailFormNEW.addEventListener('submit', async function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    justEmail = email;


    if (email) {
        // Simulate API call to send OTP
        console.log('Sending OTP to:', email);
        let req = await fetch("/api/auth/forgotPassword", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                email
            })
        });

        let res = await req.json();
        if (res.status != 200) {
            return res.error;
        };


        // Hide email form and show OTP form
        emailFormNEW.classList.add('hidden');
        otpForm.classList.remove('hidden');

        // Start countdown timer
        startCountdown();

        // Focus on OTP input
        otpInput.focus();

    } else alert("Enter email!")
});

// OTP form submission
otpForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const otp = otpInput.value.trim();
    const email = emailInput.value.trim();

    console.log('Verifying OTP:', otp);

    console.log(JSON.stringify({
        email,
        otp
    }))

    let req = await fetch("/api/auth/verify", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({
            email,
            otp
        })
    })

    let res = await req.json();
    if (res.status == 200) {
        window.location.href = "/changePassword";
        stopCountdown();

    } else console.log(res.error);
});

// Resend OTP button
resendBtn.addEventListener('click', function () {
    const email = emailInput.value.trim();
    if (email) {
        // Simulate API call to resend OTP
        console.log('Resending OTP to:', email);

        // Reset timer and start countdown again
        resetTimer();
        startCountdown();

        // Clear OTP input
        otpInput.value = '';
        otpInput.focus();
    }
});
otpInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\s/g, '');
    if (value.length > 6) {
        value = value.substring(0, 6);
    }
    e.target.value = value;
});

// Allow only numbers in OTP input
otpInput.addEventListener('keypress', function (e) {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
});





// Initialize timer display
updateTimerDisplay();


var password = document.getElementById("password"),
    confirm_password = document.getElementById("confirmPassword");


// Start countdown timer
function startCountdown() {
    timeLeft = 120;
    updateTimerDisplay();

    countdownInterval = setInterval(function () {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            stopCountdown();
            resendBtn.disabled = false;
        }
    }, 1000);
}

// Stop countdown timer
function stopCountdown() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
}

// Reset timer
function resetTimer() {
    stopCountdown();
    timeLeft = 120;
    updateTimerDisplay();
    resendBtn.disabled = true;
}

// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function validatePassword() {
    if (password.value != confirm_password.value) {
        confirm_password.setCustomValidity("Passwords Don't Match");
        return false;
    } else {
        confirm_password.setCustomValidity('');
        return true;
    }
}
