function iniciarSesion(){
    event.preventDefault();
    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    fetch("http://localhost/server_sw1/iniciosesion.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "usuario=" +encodeURIComponent(usuario) +"&contrasena=" +
        encodeURIComponent(contrasena)
    }).then(response => response.json())
    .then(data => {
        //alert(data.mensaje);
        comprobarRespuesta(data.estado);
    }).catch(error =>{
        console.error("Error", error);
    });
}

function comprobarRespuesta(estado){
    if(estado == "ok"){
        window.location.href = "../Pages/inicio.html"
    }else{
        alert("Fallo al iniciar sesión, credenciales invalidas");
    }
}

function iniciarSesion0(){
                let usuario = "admin";
                const contra = "admin";
                const user = document.getElementById("usuario").value;
                const pass = document.getElementById("contrasena").value;
                if(user != "" && pass != ""){
                    if(usuario == user && contra == pass){
                        event.preventDefault(); //Evita que la página recargue
                        window.location.href = "inicio.html";
                    }
                    else{
                        alert("Usuario y/o contraseña incorrectos");
                    }
                }
}