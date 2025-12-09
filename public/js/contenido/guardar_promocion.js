// Inicialización de Firebase
var db = firebase.apps[0].firestore();
var storage = firebase.apps[0].storage();

// Referencias a los elementos del formulario
const txtTitulo = document.querySelector('#txtTitulo');
const txtDescripcion = document.querySelector('#txtDescripcion');
const txtLugar = document.querySelector('#txtLugar');
const dateFecha = document.querySelector('#dateFecha');
const fileImagen = document.querySelector('#fileImagen');
const btnGuardarPromocion = document.querySelector('#btnGuardarPromocion');

// Evento del botón Guardar
btnGuardarPromocion.addEventListener('click', function () {

    const archivo = fileImagen.files[0];

    // 1. Validar imagen
    if (!archivo) {
        alert("Por favor, selecciona una imagen para la promoción.");
        return;
    }

    // 2. Subir imagen a Firebase Storage
    const storageRef = storage.ref('promociones/' + archivo.name);
    const uploadTask = storageRef.put(archivo);

    uploadTask.on('state_changed', 
        (snapshot) => {
            console.log("Subiendo imagen...");
        },
        (error) => {
            alert("Error al subir la imagen: " + error.message);
        },
        () => {
            // 3. Obtener URL y guardar datos en Firestore
            uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {

                const datosPromocion = {
                    titulo: txtTitulo.value,
                    descripcion: txtDescripcion.value,
                    lugar: txtLugar.value,
                    fechaEvento: dateFecha.value,
                    imagenURL: downloadURL,
                    tipo: "promocion",
                    fechaCreacion: firebase.firestore.FieldValue.serverTimestamp()
                };

                db.collection("eventos").add(datosPromocion)
                    .then(function (docRef) {
                        alert("Promoción agregada con ID: " + docRef.id);
                        limpiarFormulario();
                    })
                    .catch(function (FirebaseError) {
                        alert("Error al guardar la película en Firestore: " + FirebaseError);
                    });
            });
        }
    );
});

// Limpiar formulario
function limpiarFormulario() {
    txtTitulo.value = '';
    txtDescripcion.value = '';
    txtLugar.value = '';
    dateFecha.value = '';
    fileImagen.value = '';
    txtTitulo.focus();
}
