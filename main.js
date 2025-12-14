function login() {
    const user = document.getElementById("usuario").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    error.textContent = "";

    if (!user || !pass) {
        error.textContent = "Completa todos los campos";
        return;
    }

    fetch("https://backendprojecto-svuv.onrender.com/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario: user,
            password: pass
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            window.location.href = "pages/menu.html";
        } else {
            error.textContent = data.mensaje;
        }
    })
    .catch(() => {
        error.textContent = "Error de conexión con el servidor";
    });
}
