// guardar_otro.js – Registrar otra actividad en Firebase

document.getElementById("btnGuardarOtro").addEventListener("click", guardarOtro);

function guardarOtro() {

    // 1. Leer datos del formulario
    const nombre     = document.getElementById("txtNombreActividad").value.trim();
    const lugar      = document.getElementById("txtLugarActividad").value.trim();
    const fecha      = document.getElementById("txtFechaActividad").value;
    const detalles   = document.getElementById("txtDetallesActividad").value.trim();
    const aficheFile = document.getElementById("fileAficheActividad").files[0];

    // Validación básica
    if (!nombre || !lugar || !fecha || !detalles || !aficheFile) {
        alert("Por favor complete todos los campos y seleccione un afiche.");
        return;
    }

    // 2. Subir afiche a Firebase Storage
    const storageRef = firebase.storage().ref("afichesOtros/" + aficheFile.name);
    const uploadTask = storageRef.put(aficheFile);

    uploadTask.on("state_changed",
        function () {
            // Aquí podrías mostrar progreso si quisieras
        },
        function (error) {
            alert("Error al subir el afiche: " + error);
            console.error(error);
        },
        function () {
            // 3. Obtener URL de descarga
            uploadTask.snapshot.ref.getDownloadURL().then(function (downloadURL) {

                // 4. Crear objeto para Firestore
                const datosOtro = {
                    tipo: "otro",
                    nombre: nombre,
                    lugar: lugar,
                    fecha: fecha,
                    detalles: detalles,
                    aficheURL: downloadURL,
                    fechaRegistro: new Date()
                };

                // 5. Guardar en colección "eventos"
                firebase.firestore().collection("eventos").add(datosOtro)
                    .then(function (docRef) {
                        alert("Actividad registrada correctamente con ID: " + docRef.id);
                        limpiarFormularioOtro();
                    })
                    .catch(function (error) {
                        alert("Error al guardar la actividad en Firestore: " + error);
                        console.error(error);
                    });
            });
        }
    );
}

function limpiarFormularioOtro() {
    document.getElementById("txtNombreActividad").value = "";
    document.getElementById("txtLugarActividad").value = "";
    document.getElementById("txtFechaActividad").value = "";
    document.getElementById("txtDetallesActividad").value = "";
    document.getElementById("fileAficheActividad").value = "";
}
