// js/users/roles.js
// NO modifica login ni signup. Solo lee el usuario actual y su rol.

var db = firebase.apps[0].firestore();
var auth = firebase.apps[0].auth();

window.addEventListener('DOMContentLoaded', () => {
    const liAdmin = document.querySelector('#menuAdmin');    // items de menú para admin
    const liCliente = document.querySelector('#menuCliente'); // items de menú para cliente

    // Por defecto, ocultamos todo (por si no hay login)
    if (liAdmin) liAdmin.style.display = 'none';
    if (liCliente) liCliente.style.display = 'none';

    auth.onAuthStateChanged(async (user) => {
        if (!user) {
            // Usuario NO logueado => no ve admin ni cliente (solo lo público)
            return;
        }

        try {
            const snapshot = await db
                .collection("datosUsuarios")
                .where("idemp", "==", user.uid)
                .limit(1)
                .get();

            let rol = "cliente"; // valor por defecto

            if (!snapshot.empty) {
                const data = snapshot.docs[0].data();
                if (data.rol) {
                    rol = data.rol;
                }
            }

            if (rol === "admin") {
                if (liAdmin) liAdmin.style.display = 'block';
                if (liCliente) liCliente.style.display = 'none';
            } else {
                // cliente
                if (liAdmin) liAdmin.style.display = 'none';
                if (liCliente) liCliente.style.display = 'block';
            }

        } catch (e) {
            console.error("Error leyendo rol del usuario: ", e);
        }
    });
});
