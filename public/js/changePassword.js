let token = window.cookieStore.get("accessToken");

if (token) {
    window.location.href = "/index"
}

var password = document.getElementById("password"),
    confirm_password = document.getElementById("confirmPassword");

document.getElementById('signupLogo').src = "https://s3-us-west-2.amazonaws.com/shipsy-public-assets/shipsy/SHIPSY_LOGO_BIRD_BLUE.png";
enableSubmitButton();

let formChangePass = document.querySelector(".formChangePass");
formChangePass.addEventListener("submit", async (evt) => {
    evt.preventDefault();
    let currentPassword = document.querySelector(".currentPassword").value.trim();
    let newPassword = document.querySelector(".newPassword").value.trim();
    let email = document.querySelector(".email").value.trim();
    console.log(email, currentPassword, newPassword);
    try {
        let req = await fetch("/api/auth/changePassword", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                email,
                currentPassword,
                newPassword
            })
        });
        let res = await req.json();
        if (res.status == 201) {
            window.location.href = "/login"
        } else console.log(res.error);
    } catch (err) {
        console.log(err.message)
        throw new Error(err.message);
    }


});

function enableSubmitButton() {
    document.getElementById('submitButton').disabled = false;
}

function disableSubmitButton() {
    document.getElementById('submitButton').disabled = true;
    document.getElementById('loader').style.display = 'unset';
}

function validateSignupForm() {
    var form = document.getElementById('signupForm');

    for (var i = 0; i < form.elements.length; i++) {
        if (form.elements[i].value === '' && form.elements[i].hasAttribute('required')) {
            console.log('There are some required fields!');
            return false;
        }
    }
    onSignup();
}

function onSignup() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {

        disableSubmitButton();

        if (this.readyState == 4 && this.status == 200) {
            enableSubmitButton();
        } else {
            console.log('AJAX call failed!');
            setTimeout(function () {
                enableSubmitButton();
            }, 1000);
        }

    };

    xhttp.open("GET", "ajax_info.txt", true);
    xhttp.send();
}