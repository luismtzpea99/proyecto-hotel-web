document.addEventListener('DOMContentLoaded', () => {
  // 1. Selección de paquete y globo de actividades incluidas
  const tabs = document.querySelectorAll('.tab-btn');
  const paqueteBadge = document.getElementById('paqueteBadge');
  let paqueteSeleccionado = 'Paquete Sencillo';

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      paqueteSeleccionado = tab.dataset.paquete;

      if (paqueteSeleccionado === 'Paquete Completo') {
        paqueteBadge.hidden = false;
      } else {
        paqueteBadge.hidden = true;
      }
    });
  });

  // 2. Cambio de imagen de fondo según la habitación elegida
  const habitacionSelect = document.getElementById('habitacionSelect');
  const heroWrapper = document.getElementById('inicio');
  const fondosPorHabitacion = {
    'Estándar — Vista Bosque': 'fondo.jpg',
    'Doble Alpina': 'fondo-alpina.jpg',
    'Suite Panorámica': 'fondo-suite.jpg',
    'Cabaña Privada': 'fondo-cabana.jpg'
  };

  habitacionSelect.addEventListener('change', () => {
    const archivo = fondosPorHabitacion[habitacionSelect.value] || 'fondo.jpg';
    heroWrapper.style.backgroundImage = `
      linear-gradient(180deg, rgba(16, 19, 17, 0.55) 0%, rgba(16, 19, 17, 0.25) 45%, rgba(16, 19, 17, 0.72) 100%),
      url('${archivo}')
    `;
  });

  // 3. Contador de número de personas
  let personas = 2;
  const guestLabel = document.getElementById('guestLabel');
  const decreaseBtn = document.getElementById('decreaseBtn');
  const increaseBtn = document.getElementById('increaseBtn');

  function actualizarPersonas() {
    guestLabel.textContent = personas === 1 ? '1 persona' : `${personas} personas`;
  }

  decreaseBtn.addEventListener('click', () => {
    if (personas > 1) {
      personas--;
      actualizarPersonas();
    }
  });

  increaseBtn.addEventListener('click', () => {
    if (personas < 12) {
      personas++;
      actualizarPersonas();
    }
  });

  // 4. Validación y resumen de reserva
  const form = document.getElementById('bookingForm');
  const feedbackMsg = document.getElementById('feedbackMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const habitacion = habitacionSelect.value;
    const entrada = document.getElementById('fechaEntrada').value;
    const salida = document.getElementById('fechaSalida').value;

    if (salida <= entrada) {
      feedbackMsg.style.color = '#A63A3A';
      feedbackMsg.textContent = 'La fecha de salida debe ser posterior a la de entrada.';
      return;
    }

    feedbackMsg.style.color = '#3D5245';
    feedbackMsg.textContent = `Reserva lista: ${habitacion} (${paqueteSeleccionado}) para ${personas} personas.`;
  });

  // 5. Botón flecha para desplegar/minimizar imagen en actividades
  const toggleBtns = document.querySelectorAll('.toggle-img-btn');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.info-card');
      const imgWrap = card.querySelector('.activity-img-wrap');
      const estaAbierto = !imgWrap.hidden;

      imgWrap.hidden = estaAbierto;
      btn.classList.toggle('open', !estaAbierto);
      btn.setAttribute('aria-expanded', String(!estaAbierto));
    });
  });

  // 6. Validación y envío del formulario de contacto
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('contactName').value;
    contactFeedback.style.color = '#3D5245';
    contactFeedback.textContent = `¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`;
    contactForm.reset();
  });
});
