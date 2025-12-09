// js/users/signup.js
var auth = firebase.apps[0].auth();
var db   = firebase.apps[0].firestore();

const txtNombre  = document.querySelector('#txtNombre');
const txtEmail   = document.querySelector('#txtEmail');
const txtContra  = document.querySelector('#txtContra');
const selRol     = document.querySelector('#selRol');
const btnInsUser = document.querySelector('#btnInsUser');

btnInsUser.addEventListener('click', function () {

  const nombre = txtNombre.value.trim();
  const email  = txtEmail.value.trim();
  const pass   = txtContra.value.trim();
  const rol    = selRol.value;

  if (!nombre || !email || !pass) {
    alert("Por favor complete todos los campos.");
    return;
  }

  auth.createUserWithEmailAndPassword(email, pass)
    .then((userCredential) => {
      const user = userCredential.user;

      return db.collection("datosUsuarios").add({
        idemp:  user.uid,
        usuario: nombre,
        email:  user.email,
        rol:    rol      // "admin" o "cliente"
      });
    })
    .then(() => {
      alert("Usuario registrado correctamente.");
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert("Error al registrar usuario: " + error.message);
    });
});
