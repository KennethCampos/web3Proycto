var db = firebase.apps[0].firestore();

// Contenedores
const listaPeliculas = document.getElementById("listaPeliculas");
const listaLibros = document.getElementById("listaLibros");
const listaConciertos = document.getElementById("listaConciertos");
const listaOtros = document.getElementById("listaOtros");


//nuevo
const listaSeries = document.getElementById("listaSeries");
const listaPinturas = document.getElementById("listaPinturas");

const contenedorPromociones = document.getElementById('contenedor-promociones');



// Contadores para limitar a 10
let contador = {
    pelicula: 0,
    libro: 0,
    concierto: 0,
    otro: 0,
    //nuevo
    serie: 0,
    pintura:0
};

const LIMITE = 10;

db.collection("eventos").get().then((snapshot) => {

    snapshot.forEach((doc) => {
        const data = doc.data();
        const tipo = data.tipo;

        // Si ya llenó 10, NO muestra más
        if (contador[tipo] >= LIMITE) return;

        let imagen = "";
        let titulo = "";

        if (tipo === "pelicula") {
            imagen = data.caratulaURL;
            titulo = data.titulo;
        }
        else if (tipo === "libro") {
            imagen = data.portadaURL;
            titulo = data.titulo;
        }
        else if (tipo === "concierto") {
            imagen = data.aficheURL;
            titulo = data.banda;
        }
        else if (tipo === "otro") {
            imagen = data.aficheURL;
            titulo = data.nombre;
        }
        //nuevo
        else if (tipo === "serie") {
            imagen = data.caratulaURL;
            titulo = data.titulo;
        }   
        else if (tipo === "pintura") {
            imagen = data.pinturaURL;
            titulo = data.titulo;
        }

        const item = document.createElement("div");
        item.classList.add("item");

        item.innerHTML = `
            <img src="${imagen}" class="imgItem">
            <p class="nombreItem">${titulo}</p>
        `;

        item.addEventListener("click", () => {
            window.location.href = "detalle.html?id=" + doc.id;
        });

        // Insertar según categoría
        if (tipo === "pelicula") listaPeliculas.appendChild(item);
        if (tipo === "libro") listaLibros.appendChild(item);
        if (tipo === "concierto") listaConciertos.appendChild(item);
        if (tipo === "otro") listaOtros.appendChild(item);
        //nuevo
        if (tipo === "serie") listaSeries.appendChild(item);
        if (tipo === "pintura") listaPinturas.appendChild(item);


        contador[tipo]++;
    });

});

function verTodo(tipo) {
    window.location.href = "verTodo.html?tipo=" + tipo;
}




////// Función para cargar las promociones en el carrusel
function cargarPromociones() {
    const contenedorPromociones = document.getElementById('contenedor-promociones');

    db.collection("eventos")
        .where("tipo", "==", "promocion")
        .get()
        .then((querySnapshot) => {

            let lista = [];

            // 1. Guardar los documentos en un array
            querySnapshot.forEach((doc) => {
                let d = doc.data();
                lista.push(d);
            });

            // 2. Ordenar manualmente por fechaCreacion (descendente)
            lista.sort((a, b) => {
                let fa = a.fechaCreacion?.toMillis?.() || 0;
                let fb = b.fechaCreacion?.toMillis?.() || 0;
                return fb - fa; // descendente
            });

            // 3. Limpiar carrusel
            contenedorPromociones.innerHTML = '';

            // 4. Construir carrusel
            lista.forEach((promo, index) => {
                const divItem = document.createElement('div');
                divItem.classList.add('carousel-item');

                // Primer item = activo
                if (index === 0) {
                    divItem.classList.add('active');
                }

                divItem.innerHTML = `
                    <img src="${promo.imagenURL}" class="d-block w-100" alt="${promo.titulo}">
                    <div class="carousel-caption d-none d-md-block">
                        <h5>${promo.titulo}</h5>
                        <p>${promo.descripcion}</p>
                        <p><strong>Lugar:</strong> ${promo.lugar}</p>
                        <p><strong>Fecha:</strong> ${promo.fechaEvento}</p>
                    </div>
                `;

                contenedorPromociones.appendChild(divItem);
            });
        })
        .catch((error) => {
            console.error("Error al cargar promociones: ", error);
        });
}

document.addEventListener('DOMContentLoaded', function () {
    cargarPromociones();
});
