// detalle.js – Mostrar detalles de Películas y Libros

window.addEventListener("DOMContentLoaded", () => {

    const db = firebase.apps[0].firestore();
    const contenedor = document.querySelector("#detalle");

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get("id");

    if (!id) {
        contenedor.innerHTML = "<p>No se ha indicado ningún elemento.</p>";
        return;
    }

    function getYouTubeEmbedUrl(url) {
        if (!url) return null;
        try {
            const u = new URL(url);
            let videoId = "";

            if (u.hostname.includes("youtu.be")) {
                videoId = u.pathname.replace("/", "");
            } else if (u.searchParams.get("v")) {
                videoId = u.searchParams.get("v");
            }

            if (!videoId) return null;
            return "https://www.youtube.com/embed/" + videoId;
        } catch (e) {
            return null;
        }
    }

    db.collection("eventos").doc(id).get()
        .then((doc) => {
            if (!doc.exists) {
                contenedor.innerHTML = "<p>No encontrado.</p>";
                return;
            }

            const data = doc.data();

            // -----------------------
            //  SI ES UNA PELÍCULA
            // -----------------------
            if (data.tipo === "pelicula") {

                let trailerHTML = "";
                const embedUrl = getYouTubeEmbedUrl(data.trailerURL);

                if (embedUrl) {
                    trailerHTML = `
                        <div class="mt-4">
                            <h4>Tráiler</h4>
                            <div class="ratio ratio-16x9">
                                <iframe src="${embedUrl}" allowfullscreen></iframe>
                            </div>
                        </div>
                    `;
                }

                contenedor.innerHTML = `
                    <div class="row mt-4">
                        <div class="col-md-4 text-center">
                            <img src="${data.caratulaURL}" class="img-fluid rounded mb-3">
                        </div>

                        <div class="col-md-8">
                            <h2>${data.titulo}</h2>
                            <p><strong>Director:</strong> ${data.director || 'N/D'}</p>
                            <p><strong>Reparto:</strong> ${data.reparto || 'N/D'}</p>
                            <p><strong>Género:</strong> ${data.genero || 'N/D'}</p>
                            <p><strong>País:</strong> ${data.pais || 'N/D'}</p>
                            <p><strong>Duración:</strong> ${data.duracion ? data.duracion + " min" : 'N/D'}</p>
                            <p><strong>Disponible en:</strong> ${data.disponibleEn || 'N/D'}</p>

                            <h4 class="mt-4">Sinopsis</h4>
                            <p>${data.sinopsis}</p>

                            ${trailerHTML}
                        </div>
                    </div>
                `;
                cargarComentarios();
                return;
            }

            // -----------------------
            //  SI ES UN LIBRO
            // -----------------------
            if (data.tipo === "libro") {

                contenedor.innerHTML = `
                    <div class="row mt-4">
                        <div class="col-md-4 text-center">
                            <img src="${data.portadaURL}" class="img-fluid rounded mb-3">
                        </div>

                        <div class="col-md-8">
                            <h2>${data.titulo}</h2> 

                            <p><strong>Autor:</strong> ${data.autor}</p>
                            <p><strong>Editorial:</strong> ${data.editorial}</p>
                            <p><strong>Género:</strong> ${data.genero}</p>
                            <p><strong>Año de publicación:</strong> ${data.anioPublicacion}</p>
                            <p><strong>Dónde adquirirlo:</strong> ${data.adquirir}</p>

                            <h4 class="mt-4">Sinopsis</h4>
                            <p>${data.sinopsis}</p>
                        </div>
                    </div>
                `;
                cargarComentarios();
                return;
            }

              // -----------------------
            //  SI ES UN CONCIERTO
            // -----------------------

            if (data.tipo === "concierto") {

                 contenedor.innerHTML = `
                  <div class="row mt-4">
                      <div class="col-md-4 text-center">
                         <img src="${data.aficheURL}" class="img-fluid rounded mb-3">
                </div>

                  <div class="col-md-8">
                     <h2>${data.banda}</h2>

                     <p><strong>Fecha:</strong> ${data.fecha}</p>
                     <p><strong>Lugar:</strong> ${data.lugar}</p>
                     <p><strong>Costo de entrada:</strong> ${data.costoEntrada}</p>
                        <p><strong>Dónde adquirir:</strong> ${data.adquirir}</p>

                <h4 class="mt-4">Comentarios</h4>
                <p>${data.comentarios || "N/A"}</p>
            </div>
        </div>
    `;
    cargarComentarios();

    return;
}

          // -----------------------
            //  SI ES UNA ACTIVIDAD "OTRO"
            // -----------------------
     if (data.tipo === "otro") {

            contenedor.innerHTML = `
                <div class="row mt-4">
                    <div class="col-md-4 text-center">
                         <img src="${data.aficheURL}" class="img-fluid rounded mb-3">
                    </div>

                    <div class="col-md-8">
                        <h2>${data.nombre}</h2>

                        <p><strong>Fecha:</strong> ${data.fecha}</p>
                        <p><strong>Lugar:</strong> ${data.lugar}</p>

                        <h4 class="mt-4">Detalles</h4>
                        <p>${data.detalles}</p>
                    </div>
                </div>
                `;
                cargarComentarios();

        return;
        }

        //aqui agregar los detalles que faltan 
        // -----------------------
//  SI ES UNA SERIE
// -----------------------
if (data.tipo === "serie") {

    let trailerHTML = "";
    const embedUrl = getYouTubeEmbedUrl(data.trailerURL);

    if (embedUrl) {
        trailerHTML = `
            <div class="mt-4">
                <h4>Tráiler</h4>
                <div class="ratio ratio-16x9">
                    <iframe src="${embedUrl}" allowfullscreen></iframe>
                </div>
            </div>
        `;
    }

    contenedor.innerHTML = `
        <div class="row mt-4">
            <div class="col-md-4 text-center">
                <img src="${data.caratulaURL}" class="img-fluid rounded mb-3">
            </div>

            <div class="col-md-8">
                <h2>${data.titulo}</h2>

                <p><strong>Director:</strong> ${data.director || 'N/D'}</p>
                <p><strong>Reparto:</strong> ${data.reparto || 'N/D'}</p>
                <p><strong>Género:</strong> ${data.genero || 'N/D'}</p>
                <p><strong>País:</strong> ${data.pais || 'N/D'}</p>
                <p><strong>Temporadas:</strong> ${data.duracion || 'N/D'}</p>
                <p><strong>Disponible en:</strong> ${data.disponibleEn || 'N/D'}</p>

                <h4 class="mt-4">Sinopsis</h4>
                <p>${data.sinopsis}</p>

                ${trailerHTML}
            </div>
        </div>
    `;

    cargarComentarios();
    return;
}
///pintura
// -----------------------
//  SI ES UNA PINTURA
// -----------------------
if (data.tipo === "pintura") {

    contenedor.innerHTML = `
        <div class="row mt-4">
            <div class="col-md-4 text-center">
                <img src="${data.pinturaURL}" class="img-fluid rounded mb-3" alt="Pintura">
            </div>

            <div class="col-md-8">
                <h2>${data.titulo}</h2>

                <p><strong>Artista:</strong> ${data.artista || 'N/D'}</p>
                <p><strong>Estilo:</strong> ${data.estilo || 'N/D'}</p>
                <p><strong>Técnica:</strong> ${data.tecnica || 'N/D'}</p>
                <p><strong>Año de creación:</strong> ${data.anioCreacion || 'N/D'}</p>
                <p><strong>Dimensiones:</strong> ${data.dimencion || 'N/D'}</p>

                <h4 class="mt-4">Descripción</h4>
                <p>${data.descripcion || 'Sin descripción'}</p>
            </div>
        </div>
    `;

    cargarComentarios();
    return;
}


//pintura

        // Si en el futuro agregas conciertos, eventos, etc aquí agregamos más tipos
        })
        .catch((error) => {
            contenedor.innerHTML = "<p>Error al cargar detalles.</p>";
            console.error(error);
        });



// =============================
// Cargar comentarios del contenido
// =============================
function cargarComentarios() {
    db.collection("eventos").doc(id)
        .collection("comentarios")
        .orderBy("fecha", "desc")
        .onSnapshot(snapshot => {

            let html = "";

            snapshot.forEach(doc => {
                const com = doc.data();
                const fecha = com.fecha?.toDate().toLocaleString() || "";

                html += `
                    <div style="background:#050404; padding:10px; border-radius:6px; margin-bottom:10px;">
                        <b>${com.usuario || "Anónimo"}</b><br>    
                        <small>${fecha}</small><br>
                        ${com.texto}
                    </div>    
                `;
            });

            document.getElementById("listaComentarios").innerHTML = html;
        });
}

// =============================
// Agregar un comentario
// =============================
const btnComentar = document.getElementById("btnComentar");

btnComentar.onclick = async () => {

    const user = firebase.auth().currentUser;

    if (!user) { 
        alert("Debes iniciar sesión para comentar."); 
        return; 
    }

    const texto = document.getElementById("nuevoComentario").value.trim();
    if (!texto) return;

    // Buscar nombre del usuario
    const q = await db.collection("datosUsuarios")
        .where("email", "==", user.email)
        .limit(1)
        .get();

    let nombreUsuario = "Usuario";

    if (!q.empty) {
        nombreUsuario = q.docs[0].data().usuario || nombreUsuario;
    } else {
        nombreUsuario = user.displayName || user.email || "Usuario";
    }

    await db.collection("eventos")
        .doc(id)
        .collection("comentarios")
        .add({
            texto,
            fecha: new Date(),
            uid: user.uid,
            usuario: nombreUsuario
        });

    document.getElementById("nuevoComentario").value = "";
};



});
