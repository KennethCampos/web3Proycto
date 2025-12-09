// guardar_libro.js – Registrar un libro en Firebase

// Evento al hacer clic en el botón
document.getElementById("btnGuardarLibro").addEventListener("click", guardarLibro);

function guardarLibro() {

    // Obtener datos del formulario
    var titulo = document.getElementById("txtTituloLibro").value;
    var autor = document.getElementById("txtAutor").value;
    var genero = document.getElementById("txtGeneroLibro").value;
    var editorial = document.getElementById("txtEditorial").value;
    var anioPublicacion = document.getElementById("txtAnioPublicacion").value;
    var adquirir = document.getElementById("txtAdquirir").value;
    var sinopsis = document.getElementById("txtSinopsisLibro").value;
    var portadaFile = document.getElementById("filePortadaLibro").files[0];

    if (!titulo || !autor || !genero || !editorial || !anioPublicacion || !portadaFile) {
        alert("Por favor complete todos los campos obligatorios.");
        return;
    }

    // Subir portada a Firebase Storage
    var storageRef = firebase.storage().ref("portadasLibros/" + portadaFile.name);
    var uploadTask = storageRef.put(portadaFile);

    uploadTask.on("state_changed",
        function () {},

        function (error) {
            alert("Error al subir la portada: " + error);
        },

        function () {
            uploadTask.snapshot.ref.getDownloadURL().then(function (downloadURL) {

                // Crear objeto para Firestore
                var datosLibro = {
                    titulo: titulo,
                    autor: autor,
                    genero: genero,
                    editorial: editorial,
                    anioPublicacion: anioPublicacion,
                    adquirir: adquirir,
                    sinopsis: sinopsis,
                    portadaURL: downloadURL,
                    tipo: "libro"
                };

                // Guardar en Firestore en la colección "eventos"
                firebase.firestore().collection("eventos").add(datosLibro)
                    .then(function (docRef) {
                        alert("Libro registrado correctamente con ID: " + docRef.id);
                        limpiarFormularioLibro();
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
    document.getElementById("txtTituloLibro").value = "";
    document.getElementById("txtAutor").value = "";
    document.getElementById("txtGeneroLibro").value = "";
    document.getElementById("txtEditorial").value = "";
    document.getElementById("txtAnioPublicacion").value = "";
    document.getElementById("txtAdquirir").value = "";
    document.getElementById("txtSinopsisLibro").value = "";
    document.getElementById("filePortadaLibro").value = "";
}
