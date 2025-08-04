document.addEventListener("DOMContentLoaded", () => {
  fetch("partidos.json")
    .then((res) => {
      if (!res.ok) throw new Error("No se pudo cargar el JSON");
      return res.json();
    })
    .then((partidos) => {
      renderizarPartidos(partidos);
      window.partidosData = partidos; // guardo global para modal
    })
    .catch(() => {
      document.getElementById("partidosContainer").innerHTML =
        "<p class='text-center text-danger'>Error cargando los partidos.</p>";
    });
});

function renderizarPartidos(partidos) {
  const container = document.getElementById("partidosContainer");
  container.innerHTML = "";

  partidos.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "col-12 col-lg-6";

    const estadoBadge =
      p.estado.toLowerCase() === "jugado"
        ? "badge bg-success"
        : "badge bg-secondary";

    card.innerHTML = `
      <div class="card h-100 shadow-sm" role="button" tabindex="0" data-idx="${i}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex align-items-center mb-3 justify-content-between">
            <img src="${p.equipo1.escudo}" alt="Escudo ${p.equipo1.nombre}" class=" me-3" style="width:60px; height:60px; object-fit:cover;" />
            <h5 class="card-title mb-0">${p.equipo1.nombre} <span class="text-warning">VS</span> ${p.equipo2.nombre}</h5>
            <img src="${p.equipo2.escudo}" alt="Escudo ${p.equipo2.nombre}" class="rounded-circle ms-3" style="width:60px; height:60px; object-fit:cover;" />
          </div>
          <p class="card-text mb-1"><i class="fas fa-map-marker-alt text-warning me-1"></i><strong>Dirección (${p.equipo1.nombre}):</strong> ${p.cancha}</p>
          <p class="card-text mb-1"><i class="fas fa-calendar-day text-warning me-1"></i><strong>Fecha:</strong> ${p.fecha}</p>
          <p class="card-text mb-2"><i class="fas fa-clock text-warning me-1"></i><strong>Hora:</strong> ${p.hora}</p>
          <p class="mb-2"><strong>Estado:</strong> <span class="${estadoBadge}">${p.estado}</span></p>
          <p class="fw-bold">Resultado en sets: ${p.resultado.setsGanados.equipo1} - ${p.resultado.setsGanados.equipo2}</p>
          <button class="btn btn-warning mt-auto align-self-start" data-bs-toggle="modal" data-bs-target="#modalDetalle" onclick="mostrarDetalle(${i})">
            Ver detalles
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function mostrarDetalle(idx) {
  const p = window.partidosData[idx];
  const modalVideoWrapper = document.getElementById("modalVideoWrapper");
  const modalBody = document.getElementById("modalBody");

  // Video o placeholder
  if (p.video && p.video.trim() !== "") {
modalVideoWrapper.innerHTML = `
  <iframe
    src="${p.video}"
    title="Video del partido ${p.equipo1.nombre} vs ${p.equipo2.nombre}"
    allowfullscreen
    loading="lazy"
    referrerpolicy="no-referrer"
    class="video-embed" style="width:100%; height:350px; border:none;"
  ></iframe>
`;

  } else {
    modalVideoWrapper.innerHTML = `<div class="video-placeholder">Video no disponible</div>`;
  }

  // Detalles y tabla sets
  modalBody.innerHTML = `
    <p><strong>Dirección (${p.equipo1.nombre}):</strong> ${p.cancha}</p>
    <p><strong>Fecha y Hora:</strong> ${p.fecha} - ${p.hora}</p>
    <p><strong>Estado:</strong> ${p.estado}</p>

    <h5 class="mt-3 mb-2 text-warning">Resultado final en sets</h5>
    <p class="fw-bold fs-5">${p.resultado.setsGanados.equipo1} - ${
    p.resultado.setsGanados.equipo2
  }</p>

    <table class="table table-bordered text-light mt-3 mb-0">
      <thead class="table-warning">
        <tr>
          <th>Set</th>
          <th>${p.equipo1.nombre}</th>
          <th>${p.equipo2.nombre}</th>
        </tr>
      </thead>
      <tbody>
        ${
          p.resultado.sets.length > 0
            ? p.resultado.sets
                .map(
                  (set, i) => `
            <tr>
              <td>${i + 1}</td>
              <td>${set.equipo1}</td>
              <td>${set.equipo2}</td>
            </tr>
          `
                )
                .join("")
            : `<tr><td colspan="3" class="text-center">No hay sets jugados aún</td></tr>`
        }
      </tbody>
    </table>
  `;
}
