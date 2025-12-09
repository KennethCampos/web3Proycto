// guardar_pintura.js – Registrar una pintura en Firebase

// Evento al hacer clic en el botón
document.getElementById("btnGuardarPintura").addEventListener("click", guardarPintura);

function guardarPintura() {

    // Obtener datos del formulario
    var titulo = document.getElementById("txtTituloObra").value;
    var artista = document.getElementById("txtArtista").value;
    var estilo = document.getElementById("txtEstilo").value;
    var tecnica = document.getElementById("txtTecnica").value;
    var anioCreacion = document.getElementById("txtAnioCreacion").value;
    var dimencion = document.getElementById("txtDimencion").value;
    var descripcion = document.getElementById("txtDescripcion").value;
    var pinturaFile = document.getElementById("filePintura").files[0];

    if (!titulo || !artista || !estilo || !tecnica || !anioCreacion || !pinturaFile) {
        alert("Por favor complete todos los campos obligatorios.");
        return;
    }

    // Subir portada a Firebase Storage
    var storageRef = firebase.storage().ref("imagenPintura/" + pinturaFile.name);
    var uploadTask = storageRef.put(pinturaFile);

    uploadTask.on("state_changed",
        function () {},

        function (error) {
            alert("Error al subir la imagen: " + error);
        },

        function () {
            uploadTask.snapshot.ref.getDownloadURL().then(function (downloadURL) {

                // Crear objeto para Firestore
                var datosPintura = {
                    titulo: titulo,
                    artista: artista,
                    estilo: estilo,
                    tecnica: tecnica,
                    anioCreacion: anioCreacion,
                    dimencion: dimencion,
                    descripcion: descripcion,
                    pinturaURL: downloadURL,
                    tipo: "pintura"
                };

                // Guardar en Firestore en la colección "eventos"
                firebase.firestore().collection("eventos").add(datosPintura)
                    .then(function (docRef) {
                        alert("Pintura registrada correctamente con ID: " + docRef.id);
                        limpiarFormularioPintura();
                    })
                    .catch(function (error) {
                        alert("Error al guardar en Firestore: " + error);
                    });
            });
        }
    );
}

// Función para limpiar formulario
function limpiarFormularioLibro() {
    txtTituloObra.value = "";
    txtArtista.value = "";
    txtEstilo.value = "";
    txtTecnica.value = "";
    txtAnioCreacion.value = "";
    txtDimencion.value = "";
    txtDescripcion.value = "";
    filePintura.value = "";
}

