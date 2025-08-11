function registrarUsuario() {
    const username = document.getElementById("user").value;
    const contra = document.getElementById("contra").value;
    const name = document.getElementById("name").value;
    const correo = document.getElementById("correo").value;
    const hbd = document.getElementById("hbd").value;

    const datos = {
        username,
        contra,
        name,
        correo,
        hbd
    };

    fetch('registro.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams(datos)
    })
    .then(response => {
        if (response.redirected) {
            window.location.href = response.url;
        } else {
            return response.text();
        }
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error('Error en la solicitud:', error);
    });
}