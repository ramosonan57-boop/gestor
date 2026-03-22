let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
    {user:"admin", pass:"1234", admin:true}
];

let archivos = JSON.parse(localStorage.getItem("archivos")) || [];

let usuarioActual = null;

function irLogin(){
    document.getElementById("loginSection").scrollIntoView({
        behavior:"smooth"
    });
}

function login(){

    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;

    let encontrado = usuarios.find(u => u.user === user && u.pass === pass);

    if(encontrado){

        usuarioActual = encontrado;

        document.getElementById("loginSection").style.display = "none";
        document.getElementById("appPanel").style.display = "flex";

        document.getElementById("bienvenida").innerText = "Bienvenido " + user;

        if(encontrado.admin){
            document.getElementById("adminPanel").style.display = "block";
            mostrarTodos();
        }

        mostrarMis();

    }else{
        alert("Usuario o contraseña incorrectos");
    }
}

function logout(){
    location.reload();
}

function crearUsuario(){

    let nuevoUser = document.getElementById("nuevoUser").value;
    let nuevoPass = document.getElementById("nuevoPass").value;

    if(!nuevoUser || !nuevoPass){
        alert("Completa los campos");
        return;
    }

    usuarios.push({
        user:nuevoUser,
        pass:nuevoPass,
        admin:false
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario creado");
}

function subirArchivo(){

    let file = document.getElementById("fileInput").files[0];

    if(!file){
        alert("Selecciona un archivo");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e){

        archivos.push({
            usuario:usuarioActual.user,
            nombre:file.name,
            data:e.target.result
        });

        localStorage.setItem("archivos", JSON.stringify(archivos));

        mostrarMis();
        if(usuarioActual.admin) mostrarTodos();
    };

    reader.readAsDataURL(file);
}

function mostrarMis(){

    let cont = document.getElementById("misArchivos");
    cont.innerHTML = "<h3>Mis Archivos</h3>";

    let mis = archivos.filter(a => a.usuario === usuarioActual.user);

    if(mis.length === 0){
        cont.innerHTML += "<p>No tienes archivos</p>";
        return;
    }

    mis.forEach(a => {
        cont.innerHTML += `
            <div>
                📄 ${a.nombre}
                <br>
                <a href="${a.data}" download>Descargar</a>
            </div>
        `;
    });
}

function mostrarTodos(){

    let cont = document.getElementById("todosArchivos");
    cont.innerHTML = "<h3>Todos los archivos</h3>";

    archivos.forEach(a => {
        cont.innerHTML += `
            <div>
                👤 ${a.usuario} → ${a.nombre}
                <br>
                <a href="${a.data}" download>Descargar</a>
            </div>
        `;
    });
}

function backup(){
    let blob = new Blob([JSON.stringify(archivos)]);
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup.json";
    a.click();
}