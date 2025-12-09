// JavaScript Document
// Inicialización de Firebase
var db = firebase.apps[0].firestore();
var storage = firebase.apps[0].storage();

// Referencias a los elementos del formulario
const txtTitulo = document.querySelector('#txtTitulo');
const txtSinopsis = document.querySelector('#txtSinopsis');
const selGenero = document.querySelector('#selGenero');
const txtDirector = document.querySelector('#txtDirector');
const txtReparto = document.querySelector('#txtReparto');
const txtPais = document.querySelector('#txtPais');
const numDuracion = document.querySelector('#numDuracion');
const txtDisponible = document.querySelector('#txtDisponible');
const fileCaratula = document.querySelector('#fileCaratula');
const btnGuardarPelicula = document.querySelector('#btnGuardarPelicula');

// Asignar listener al botón de guardar
btnGuardarPelicula.addEventListener('click', function () {
    const archivo = fileCaratula.files[0];

    // 1. Validar que se haya seleccionado una carátula
    if (!archivo) {
        alert("Por favor, selecciona una carátula.");
        return;
    }

    // 2. Subir el archivo a Firebase Storage
    const storageRef = storage.ref('caratulas/' + archivo.name);
    const uploadTask = storageRef.put(archivo);

    uploadTask.on('state_changed', 
        (snapshot) => {
            // Manejar el progreso de la subida (opcional)
            console.log('Subiendo...');
        }, 
        (error) => {
            // Manejar errores de subida
            alert('Error al subir la carátula: ' + error.message);
        }, 
        () => {
            // 3. Obtener la URL de descarga y guardar datos en Firestore
            uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
                const datosPelicula = {
                    "titulo": txtTitulo.value,
                    "sinopsis": txtSinopsis.value,
                    "genero": selGenero.value,
                    "director": txtDirector.value,
                    "reparto": txtReparto.value,
                    "pais": txtPais.value,
                    "duracion": parseInt(numDuracion.value), // Asegurar que es un número
                    "disponibleEn": txtDisponible.value,
                    "caratulaURL": downloadURL, // Guardar la URL de la carátula
                    trailerURL: document.getElementById("txtTrailer").value,
                    "tipo": "pelicula", // Identificador de tipo de evento
                    "fechaCreacion": firebase.firestore.FieldValue.serverTimestamp() // Fecha del servidor
                };

                // Guardar en la nueva colección 'eventos'
                db.collection("eventos").add(datosPelicula)
                    .then(function (docRef) {
                        alert("Película agregada satisfactoriamente con ID: " + docRef.id);
                        limpiarFormulario();
                    })
                    .catch(function (FirebaseError) {
                        alert("Error al guardar la película en Firestore: " + FirebaseError);
                    });
            });
        }
    );
});

// Función para limpiar el formulario después de guardar
function limpiarFormulario(){
    txtTitulo.value = '';
    txtSinopsis.value = '';
    selGenero.value = '';
    txtDirector.value = '';
    txtReparto.value = '';
    txtPais.value = '';
    numDuracion.value = '';
    txtDisponible.value = '';
    fileCaratula.value = ''; // Limpiar el input file
    txtTitulo.focus();
}