// JavaScript Document
var db = firebase.apps[0].firestore();
var storage = firebase.apps[0].storage().ref();

// Inputs
const txtTitulo = document.querySelector('#txtTitulo');
const txtDescripcion = document.querySelector('#txtDescripcion');
const txtDisponible = document.querySelector('#txtDisponible');
const txtDuracion = document.querySelector('#txtDuracion');
const txtAnio = document.querySelector('#txtAnio');
const txtAutor = document.querySelector('#txtAutor');
const cbCategoria = document.querySelector('#cbCategoria');
const txtArchi = document.querySelector('#txtArchi');

const btnLoad  = document.querySelector('#btnLoad');

// 🔹 1) Cargar categorías en el select
db.collection("categorias").get().then((query) => {
    query.forEach((doc) => {
        const opt = document.createElement("option");
        opt.value = doc.id;        // ID de Firestore
        opt.textContent = doc.data().nombre;
        cbCategoria.appendChild(opt);
    });
});

// 🔹 2) Guardar contenido con imagen
btnLoad.addEventListener('click', function(){
	const archivo = txtArchi.files[0];

	if(!archivo){
		alert('Debe seleccionar una imagen');
		return;
	}

	const nomarch = "contenido_" + Date.now() + "_" + archivo.name;
	const metadata = { contentType : archivo.type };

	// Subir imagen
	storage.child('contenidos/' + nomarch).put(archivo, metadata)
	.then(snapshot => snapshot.ref.getDownloadURL())
	.then(url => {

		// Guardar en Firestore
		db.collection("contenidos").add({
			"titulo": txtTitulo.value,
			"descripcion": txtDescripcion.value,
			"disponible_en": txtDisponible.value,
			"duracion": txtDuracion.value,
			"año": parseInt(txtAnio.value),
			"autor": txtAutor.value,
			"id_categoria": cbCategoria.value,
			"url_imagen": url
		})
		.then(() => {
			alert("Contenido agregado correctamente");
			limpiar();
		})
		.catch(err => alert("Error al guardar contenido: " + err));
	});
});

function limpiar(){
	txtTitulo.value = "";
	txtDescripcion.value = "";
	txtDisponible.value = "";
	txtDuracion.value = "";
	txtAnio.value = "";
	txtAutor.value = "";
	cbCategoria.value = "";
	txtArchi.value = "";
}
