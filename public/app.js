// app.js - Frontend: captura el término, llama a la API y muestra el resultado.
const formulario = document.getElementById('formBusqueda');
const caja = document.getElementById('txtBusqueda');
const estado = document.getElementById('estado');
const contenedor = document.getElementById('resultados');

// 1) Captura del evento: el usuario presiona "Buscar" o Enter
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();            // evita que la página se recargue
  buscar(caja.value.trim());
});

async function buscar(termino) {
  // 2) Validación rápida en el navegador
  if (termino.length < 2) {
    mostrarMensaje('⚠️ Escribe al menos 2 caracteres para buscar.', 'error');
    contenedor.innerHTML = '';
    return;
  }

  mostrarMensaje('Buscando…', 'cargando');

  try {
    // 3) Solicitud HTTP GET a la API del backend
    const respuesta = await fetch(`/api/productos?q=${encodeURIComponent(termino)}`);
    const datos = await respuesta.json();

    if (!datos.ok) {
      mostrarMensaje('⚠️ ' + datos.mensaje, 'error');
      return;
    }

    // 4) Mostrar el resultado en pantalla
    pintarResultados(datos);
  } catch (error) {
    mostrarMensaje('❌ No se pudo conectar con el servidor.', 'error');
  }
}

function pintarResultados({ termino, total, resultados }) {
  contenedor.innerHTML = '';
  if (total === 0) {
    mostrarMensaje(`No encontramos productos para “${termino}”. Prueba con otra palabra.`, 'vacio');
    return;
  }
  mostrarMensaje(`Se encontraron <b>${total}</b> producto(s) para “${termino}”.`, 'ok');

  for (const p of resultados) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';
    tarjeta.innerHTML = `
      <div class="icono">${p.imagen}</div>
      <span class="categoria">${p.categoria}</span>
      <h3>${p.nombre}</h3>
      <p class="precio">$${p.precio.toFixed(2)}</p>
      <p class="stock ${p.stock > 0 ? 'si' : 'no'}">
        ${p.stock > 0 ? `Disponible (${p.stock} u.)` : 'Agotado'}
      </p>`;
    contenedor.appendChild(tarjeta);
  }
}

function mostrarMensaje(html, tipo) {
  estado.innerHTML = html;
  estado.className = 'estado ' + tipo;
}

// Permite abrir la página con ?q=termino (útil para compartir una búsqueda)
const inicial = new URLSearchParams(location.search).get('q');
if (inicial !== null) {
  caja.value = inicial;
  if (!new URLSearchParams(location.search).has('soloEscribir')) buscar(inicial.trim());
}
