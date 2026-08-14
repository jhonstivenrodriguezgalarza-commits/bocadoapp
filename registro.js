const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");

const password = document.getElementById("password");
const repetirPassword = document.getElementById("repetirPassword");

const verPassword = document.getElementById("verPassword");
const verRepetirPassword = document.getElementById("verRepetirPassword");

const btnRegistro = document.getElementById("btnRegistro");
const btnVolver = document.getElementById("btnVolver");

const error = document.getElementById("error");
const mensajeFlotante = document.getElementById("mensajeFlotante");


verPassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        verPassword.classList.remove("fa-eye");
        verPassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        verPassword.classList.remove("fa-eye-slash");
        verPassword.classList.add("fa-eye");

    }

});


verRepetirPassword.addEventListener("click", () => {

    if (repetirPassword.type === "password") {

        repetirPassword.type = "text";

        verRepetirPassword.classList.remove("fa-eye");
        verRepetirPassword.classList.add("fa-eye-slash");

    } else {

        repetirPassword.type = "password";

        verRepetirPassword.classList.remove("fa-eye-slash");
        verRepetirPassword.classList.add("fa-eye");

    }

});


btnRegistro.addEventListener("click", () => {

    if (
        nombre.value.trim() === "" ||
        correo.value.trim() === "" ||
        password.value.trim() === "" ||
        repetirPassword.value.trim() === ""
    ) {

        error.innerHTML = "Todos los campos son obligatorios";
        error.style.color = "red";

    } else if (password.value !== repetirPassword.value) {

        error.innerHTML = "Las contraseñas no coinciden";
        error.style.color = "red";

    } else {
        error.innerHTML = "Registro exitoso";
        error.style.color = "green";
        
          setTimeout(() => {
            nombre.value = "";
            correo.value= "";
            password.value="";
            repetirPassword.value="";
        error.innerHTML = "";
    }, 3000);
        

    }

});
btnVolver.addEventListener("click",()=>{
    window.location.replace("inicio.html")
})