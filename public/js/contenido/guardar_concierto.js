// guardar_concierto.js – Registrar un concierto en Firebase

document.getElementById("btnGuardarConcierto").addEventListener("click", guardarConcierto);

function guardarConcierto() {

    // 1. Leer datos del formulario
    const banda       = document.getElementById("txtBanda").value.trim();
    const lugar       = document.getElementById("txtLugar").value.trim();
    const fecha       = document.getElementById("txtFecha").value;
    const costo       = document.getElementById("txtCosto").value;
    const adquirir    = document.getElementById("txtAdquirir").value.trim();
    const comentarios = document.getElementById("txtComentarios").value.trim();
    const aficheFile  = document.getElementById("fileAfiche").files[0];

    // Validación básica
    if (!banda || !lugar || !fecha || !costo || !adquirir || !aficheFile) {
        alert("Por favor complete todos los campos obligatorios y seleccione un afiche.");
        return;
    }

    // 2. Subir afiche a Firebase Storage
    const storageRef = firebase.storage().ref("afichesConciertos/" + aficheFile.name);
    const uploadTask = storageRef.put(aficheFile);

    uploadTask.on("state_changed",
        function () {
            // Aquí podrías mostrar barra de progreso si quieres
        },
        function (error) {
            alert("Error al subir el afiche: " + error);
            console.error(error);
        },
        function () {
            // 3. Obtener URL de descarga
            uploadTask.snapshot.ref.getDownloadURL().then(function (downloadURL) {

                // 4. Crear objeto para Firestore
                const datosConcierto = {
                    tipo: "concierto",
                    banda: banda,
                    lugar: lugar,
                    fecha: fecha,
                    costoEntrada: costo,
                    adquirir: adquirir,
                    comentarios: comentarios,
                    aficheURL: downloadURL,
                    fechaRegistro: new Date()
                };

                // 5. Guardar en colección "eventos"
                firebase.firestore().collection("eventos").add(datosConcierto)
                    .then(function (docRef) {
                        alert("Concierto registrado correctamente con ID: " + docRef.id);
                        limpiarFormularioConcierto();
                    })
                    .catch(function (error) {
                        alert("Error al guardar el concierto en Firestore: " + error);
                        console.error(error);
                    });
            });
        }
    );
}

function limpiarFormularioConcierto() {
    document.getElementById("txtBanda").value = "";
    document.getElementById("txtLugar").value = "";
    document.getElementById("txtFecha").value = "";
    document.getElementById("txtCosto").value = "";
    document.getElementById("txtAdquirir").value = "";
    document.getElementById("txtComentarios").value = "";
    document.getElementById("fileAfiche").value = "";
}
