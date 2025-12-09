// js/users/login.js
var auth = firebase.apps[0].auth();

const txtEmail = document.querySelector('#txtEmail');
const txtContra = document.querySelector('#txtContra');
const btnLogIn = document.querySelector('#btnLogIn');

btnLogIn.addEventListener('click', function () {

  const email = txtEmail.value.trim();
  const pass  = txtContra.value.trim();

  if (!email || !pass) {
    alert("Por favor, ingrese correo y contraseña.");
    return;
  }

  auth.signInWithEmailAndPassword(email, pass)
    .then((userCredential) => {
      alert("Bienvenido/a");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert("Error al iniciar sesión: " + error.message);
    });
});
