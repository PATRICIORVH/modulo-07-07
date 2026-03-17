const respuesta = document.getElementById('respuesta');
const listaPeliculas = document.getElementById('listaPeliculas');
const listaActores = document.getElementById('listaActores');

// Mostrar películas
document.getElementById('btnPeliculas').addEventListener('click', async () => {
  try {
    const res = await fetch('/peliculas');
    const data = await res.json();

    listaPeliculas.innerHTML = '';

    data.forEach(pelicula => {
      const actores = pelicula.Actors?.length
        ? pelicula.Actors.map(actor => actor.nombre).join(', ')
        : 'Sin actores asignados';

      listaPeliculas.innerHTML += `
        <div class="card">
          <p><strong>ID:</strong> ${pelicula.id}</p>
          <p><strong>Título:</strong> ${pelicula.titulo}</p>
          <p><strong>Año:</strong> ${pelicula.anio}</p>
          <p><strong>Actores:</strong> ${actores}</p>
        </div>
      `;
    });
  } catch (error) {
    respuesta.textContent = 'Error al listar películas';
  }
});

// Mostrar actores
document.getElementById('btnActores').addEventListener('click', async () => {
  try {
    const res = await fetch('/actores');
    const data = await res.json();

    listaActores.innerHTML = '';

    data.forEach(actor => {
      const peliculas = actor.Peliculas?.length
        ? actor.Peliculas.map(pelicula => pelicula.titulo).join(', ')
        : 'Sin películas asignadas';

      listaActores.innerHTML += `
        <div class="card">
          <p><strong>ID:</strong> ${actor.id}</p>
          <p><strong>Nombre:</strong> ${actor.nombre}</p>
          <p><strong>Fecha nacimiento:</strong> ${actor.fecha_nacimiento}</p>
          <p><strong>Películas:</strong> ${peliculas}</p>
        </div>
      `;
    });
  } catch (error) {
    respuesta.textContent = 'Error al listar actores';
  }
});

// Crear película
document.getElementById('formPelicula').addEventListener('submit', async (e) => {
  e.preventDefault();

  const body = {
    titulo: document.getElementById('titulo').value,
    anio: Number(document.getElementById('anio').value)
  };

  try {
    const res = await fetch('/peliculas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    respuesta.textContent = JSON.stringify(data, null, 2);
    e.target.reset();
  } catch (error) {
    respuesta.textContent = 'Error al crear película';
  }
});

// Crear actor
document.getElementById('formActor').addEventListener('submit', async (e) => {
  e.preventDefault();

  const body = {
    nombre: document.getElementById('nombre').value,
    fecha_nacimiento: document.getElementById('fecha_nacimiento').value
  };

  try {
    const res = await fetch('/actores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    respuesta.textContent = JSON.stringify(data, null, 2);
    e.target.reset();
  } catch (error) {
    respuesta.textContent = 'Error al crear actor';
  }
});

// Asignar actor a película
document.getElementById('formAsignar').addEventListener('submit', async (e) => {
  e.preventDefault();

  const body = {
    pelicula_id: Number(document.getElementById('pelicula_id').value),
    actor_id: Number(document.getElementById('actor_id').value)
  };

  try {
    const res = await fetch('/asignar-actor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    respuesta.textContent = JSON.stringify(data, null, 2);
    e.target.reset();
  } catch (error) {
    respuesta.textContent = 'Error al asignar actor';
  }
});