var db = firebase.apps[0].firestore();

const txtNuevaCategoria = document.querySelector('#txtNuevaCategoria');
const btnAddCategoria = document.querySelector('#btnAddCategoria');

btnAddCategoria.addEventListener("click", function() {
    const nombre = txtNuevaCategoria.value.trim();

    if (nombre === "") {
        alert("Debe escribir una categoría.");
        return;
    }

    db.collection("categorias").add({ nombre })
    .then(() => {
        alert("Categoría agregada exitosamente.");
        txtNuevaCategoria.value = "";
    })
    .catch(err => alert("Error al agregar: " + err));
});
