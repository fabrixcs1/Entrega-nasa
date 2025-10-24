const input = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const contenedor = document.getElementById("contenedor");
const urlBase = "https://images-api.nasa.gov/search?q=";

// Evento principal
btnBuscar.addEventListener("click", cargarDatos);

// También permite buscar presionando Enter
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") cargarDatos();
});

async function cargarDatos() {
  const search = input.value.trim().toLowerCase();
  contenedor.innerHTML = "";

  if (search === "") {
    contenedor.innerHTML = `<p class="text-danger text-center">⚠️ Ingresá un término para buscar imágenes.</p>`;
    return;
  }

  try {
    const response = await fetch(urlBase + search);

    if (!response.ok) {
      throw new Error("Error al cargar información");
    }

    const data = await response.json();
    const items = data.collection.items;

    if (items.length === 0) {
      contenedor.innerHTML = `<p class="text-warning text-center">No se encontraron resultados para "${search}".</p>`;
      return;
    }

    // Generar las tarjetas
    let html = "";
    for (const item of items) {
      const { title, description, date_created, description_508 } = item.data[0];
      const desc = description_508 || description || "Sin descripción disponible.";
      const image = item.links ? item.links[0].href : "img/default.jpg";

      html += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
          <div class="card h-100 shadow-sm">
            <img src="${image}" class="card-img-top" alt="${title}">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${title}</h5>
              <p class="card-text flex-grow-1">${desc.slice(0, 150)}...</p>
              <p class="card-text text-muted"><small>📅 ${new Date(date_created).toLocaleDateString()}</small></p>
            </div>
          </div>
        </div>
      `;
    }

    contenedor.innerHTML = `
      <div class="row justify-content-center">
        ${html}
      </div>
    `;
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = `<p class="text-danger text-center">❌ Ocurrió un error al obtener los datos.</p>`;
  }
}
