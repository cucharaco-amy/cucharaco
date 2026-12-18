const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx1AqF13kEZrUyiqZ-Dgrmthn7t3xqz7ogv1deQsnPUtHWwQp9XxINjsIPlp_LhdQgA/exec";

// --- 1. LÓGICA DE VERIFICACIÓN DE CUPO (HOME) ---
async function verificarCupo() {
    const popup = document.getElementById('popupCupo');
    if (!popup) return; 

    try {
        const response = await fetch(SCRIPT_URL);
        const data = await response.json();
        
        const titulo = document.getElementById('popupTitulo');
        const mensaje = document.getElementById('popupMensaje');
        const accion = document.getElementById('popupAccion');
        const linkInscripcion = document.querySelector('a[href="inscripcion.html"]');

        popup.style.display = 'block';

        if (data.disponible) {
            titulo.innerText = "¡Prueba Piloto Abierta!";
            mensaje.innerText = "Estamos buscando a nuestros primeros 25 clientes. ¡Aún quedan cupos disponibles!";
            accion.innerHTML = `<a href="inscripcion.html" class="btn-primary">INSCRIBIRME AHORA</a>`;
        } else {
            titulo.innerText = "Cupos Completados";
            mensaje.innerText = "Por el momento hemos cubierto el cupo de la prueba piloto.";
            accion.innerHTML = `<button onclick="cerrarPopup()" class="btn-primary">ENTENDIDO</button>`;
            
            if (linkInscripcion) {
                linkInscripcion.style.opacity = "0.5";
                linkInscripcion.style.pointerEvents = "none";
                linkInscripcion.innerText = "Inscripción (Cerrada)";
            }
        }
    } catch (error) {
        console.error("Error al verificar cupo:", error);
    }
}

function cerrarPopup() {
    const popup = document.getElementById('popupCupo');
    if (popup) popup.style.display = 'none';
}

// --- 2. LÓGICA DE CAMBIO DE MENÚ (MENÚ) ---
function abrirModalCambio(e) {
    if (e) e.preventDefault();
    
    const ahora = new Date();
    const diaSemana = ahora.getDay(); // 0: Dom, 3: Mié
    const hora = ahora.getHours();

    // Bloqueo: Miércoles después de las 20hs, o Jueves, Viernes, Sábado, Domingo.
    const esFueraDePlazo = (diaSemana === 3 && hora >= 20) || (diaSemana > 3) || (diaSemana === 0);

    if (esFueraDePlazo) {
        alert("El plazo para cambios ha cerrado (Miércoles 20:00 hs). Se habilitará nuevamente la próxima semana.");
        return;
    }

    const modal = document.getElementById('modalCambioMenu');
    if (modal) {
        modal.style.display = 'block';
    } else {
        console.error("No se encontró el modal con ID 'modalCambioMenu'");
    }
}

function cerrarModalCambio() {
    const modal = document.getElementById('modalCambioMenu');
    if (modal) modal.style.display = 'none';
}

function enviarCambioWhatsApp() {
    const nombre = document.getElementById('cambioNombre').value.trim();
    const plato = document.getElementById('cambioPlato').value;

    if (!nombre || !plato) {
        alert("Por favor, completa el nombre y selecciona un plato.");
        return;
    }

    const texto = `*Solicitud de Cambio de Menú - Cuchara & Co*\n` +
                  `*Cliente:* ${nombre}\n` +
                  `*Nuevo Plato:* ${plato}\n` +
                  `*Costo adicional:* $4.000\n\n` +
                  `_Enviado según términos de frescura (Cierre Miércoles 20hs)._`;

    window.open(`https://wa.me/5491131445518?text=${encodeURIComponent(texto)}`, '_blank', 'noopener,noreferrer');
    cerrarModalCambio();
}

// --- 3. INICIALIZACIÓN ---
window.addEventListener('load', function() {
    verificarCupo();
});

// Cerrar cualquier modal al hacer clic fuera de la caja
window.addEventListener('click', function(event) {
    const modalCambio = document.getElementById('modalCambioMenu');
    const modalCupo = document.getElementById('popupCupo');
    const modalInfo = document.getElementById('infoModal');
    
    if (modalCambio && event.target === modalCambio) cerrarModalCambio();
    if (modalCupo && event.target === modalCupo) cerrarPopup();
    if (modalInfo && event.target === modalInfo && typeof closeModal === 'function') closeModal();
});
