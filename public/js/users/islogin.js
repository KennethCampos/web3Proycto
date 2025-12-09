// js/users/islogin.js

var auth = firebase.apps[0].auth();
var db   = firebase.apps[0].firestore();

function toggleClass(nombreClase, mostrar) {
  const elems = document.querySelectorAll("." + nombreClase);
  elems.forEach(el => {
    el.style.display = mostrar ? "inline-block" : "none";
  });
}

// Visitante
function estadoVisitante() {
  toggleClass("menu-publico", true);
  toggleClass("menu-privado", false);
  toggleClass("menu-admin", false);
}

// Cliente
function estadoCliente() {
  toggleClass("menu-publico", false);
  toggleClass("menu-privado", true);
  toggleClass("menu-admin", false);
}

// Admin
function estadoAdmin() {
  toggleClass("menu-publico", false);
  toggleClass("menu-privado", true);
  toggleClass("menu-admin", true);
}

// modo: sin nada (página normal) o 'admin' (solo admin)
function initAuth(modo) {

  estadoVisitante(); // mientras Firebase responde

  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      estadoVisitante();

      if (modo === "admin") {
        window.location.href = "login.html";
      }
      return;
    }

    let rol = "cliente";

    try {
      const snap = await db.collection("datosUsuarios")
        .where("idemp", "==", user.uid)
        .limit(1)
        .get();

      if (!snap.empty) {
        const data = snap.docs[0].data();
        if (data.rol === "admin") {
          rol = "admin";
        }
      }
    } catch (error) {
      console.error("Error leyendo rol:", error);
    }

    if (rol === "admin") {
      estadoAdmin();
    } else {
      estadoCliente();
    }

    if (modo === "admin" && rol !== "admin") {
      alert("No tienes permisos para ver esta página.");
      window.location.href = "index.html";
    }
  });
}

function salir() {
  auth.signOut()
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert("Error al cerrar la sesión: " + error.message);
    });
}
