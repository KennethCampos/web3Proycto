var db = firebase.firestore();

const url = new URLSearchParams(window.location.search);
const tipo = url.get("tipo");

document.getElementById("titulo").textContent =
    "Mostrando todos los " + tipo + "s";

const contenedor = document.getElementById("contenedorTodo");

db.collection("eventos")
  .where("tipo", "==", tipo)
  .get()
  .then(snapshot => {
    snapshot.forEach(doc => {
        const data = doc.data();

        let imagen = data.caratulaURL || data.portadaURL || data.aficheURL || data.pinturaURL;
        let titulo = data.titulo || data.banda || data.nombre;

        const item = document.createElement("div");
        item.classList.add("item");

        item.innerHTML = `
            <img src="${imagen}" class="imgItem">
            <p class="nombreItem">${titulo}</p>
        `;

        item.onclick = () => {
            window.location.href = "detalle.html?id=" + doc.id;
        };

        contenedor.appendChild(item);
    });
});
