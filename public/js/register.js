form.addEventListener("submit", async function (evt) {
    evt.preventDefault();
    let formData = new FormData(evt.target);
    let userData = Object.fromEntries(formData.entries());
    let req = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(userData)
    });
    if (req.status == 201) window.location.href = "/"
})