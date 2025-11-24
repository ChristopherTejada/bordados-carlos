// ===== EFECTO CREMALLERA CON ARRASTRE =====
const zipperOverlay = document.getElementById('zipperOverlay');
const zipperPull = document.getElementById('zipperPull');
const mainContent = document.getElementById('mainContent');

let isDragging = false;
let startY = 0;
let currentY = 0;
const dragThreshold = 200; // Píxeles que debe arrastrar para abrir

function openZipper() {
  zipperOverlay.classList.add('opened');
  
  // Después de la animación, ocultar completamente el overlay
  setTimeout(() => {
    zipperOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Permitir scroll
  }, 1500);
}

// Manejo de arrastre con mouse
zipperPull.addEventListener('mousedown', (e) => {
  isDragging = true;
  startY = e.clientY;
  zipperPull.classList.add('dragging');
  e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  
  currentY = e.clientY - startY;
  
  // Limitar el movimiento solo hacia abajo
  if (currentY > 0) {
    zipperPull.style.setProperty('--drag-y', `calc(-50% + ${currentY}px)`);
    
    // Si llegó al umbral, abrir
    if (currentY >= dragThreshold) {
      isDragging = false;
      zipperPull.classList.remove('dragging');
      openZipper();
    }
  }
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    zipperPull.classList.remove('dragging');
    
    // Si no llegó al umbral, volver a la posición inicial
    if (currentY < dragThreshold) {
      zipperPull.style.setProperty('--drag-y', '-50%');
    }
  }
});

// Manejo de arrastre con touch (móviles)
zipperPull.addEventListener('touchstart', (e) => {
  isDragging = true;
  startY = e.touches[0].clientY;
  zipperPull.classList.add('dragging');
  e.preventDefault();
});

document.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  
  currentY = e.touches[0].clientY - startY;
  
  // Limitar el movimiento solo hacia abajo
  if (currentY > 0) {
    zipperPull.style.setProperty('--drag-y', `calc(-50% + ${currentY}px)`);
    
    // Si llegó al umbral, abrir
    if (currentY >= dragThreshold) {
      isDragging = false;
      zipperPull.classList.remove('dragging');
      openZipper();
    }
  }
});

document.addEventListener('touchend', () => {
  if (isDragging) {
    isDragging = false;
    zipperPull.classList.remove('dragging');
    
    // Si no llegó al umbral, volver a la posición inicial
    if (currentY < dragThreshold) {
      zipperPull.style.setProperty('--drag-y', '-50%');
    }
  }
});

// Prevenir scroll mientras la cremallera está cerrada
document.body.style.overflow = 'hidden';

// ===== FORMULARIO DE CONTACTO ORIGINAL =====
document.getElementById("formContacto").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Gracias por enviar tu mensaje. Me pondré en contacto pronto.");
  this.reset();
});

// ===== SMOOTH SCROLL PARA NAVEGACIÓN =====
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SISTEMA DE ADMINISTRACIÓN =====

// IMPORTANTE: Cambia estos datos por los tuyos
// Puedes agregar múltiples usuarios aquí
const ADMIN_USERS = [
  { email: 'admin@bordadoscarlitos.com', password: '123456' },
  { email: 'carlos@bordados.com', password: 'carlos123' },
  { email: 'prueba@test.com', password: 'prueba' }
];

// Cargar pedidos desde localStorage
let orders = JSON.parse(localStorage.getItem('orders') || '[]');
let editingOrderId = null;

// Elementos del DOM
const loginModal = document.getElementById('loginModal');
const adminFullModal = document.getElementById('adminFullModal');

// ===== GESTIÓN DE MODALES =====

// Abrir modal de login cuando se hace click en Admin
document.getElementById('adminBtn').addEventListener('click', (e) => {
  e.preventDefault();
  loginModal.classList.add('active');
  // Limpiar campos
  document.getElementById('adminEmail').value = '';
  document.getElementById('adminPassword').value = '';
  document.getElementById('errorMessage').style.display = 'none';
});

// Cerrar modal de login
document.getElementById('closeLogin').addEventListener('click', () => {
  loginModal.classList.remove('active');
  document.getElementById('errorMessage').style.display = 'none';
});

// Cerrar modal admin completo
document.getElementById('closeAdminFull').addEventListener('click', () => {
  adminFullModal.classList.remove('active');
  // Limpiar formulario
  document.getElementById('orderForm').reset();
  editingOrderId = null;
  document.getElementById('saveOrderText').textContent = '💾 Guardar Pedido';
  document.getElementById('cancelEdit').style.display = 'none';
});

// Cerrar modales con tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (loginModal.classList.contains('active')) {
      loginModal.classList.remove('active');
      document.getElementById('errorMessage').style.display = 'none';
    }
    if (adminFullModal.classList.contains('active')) {
      adminFullModal.classList.remove('active');
      document.getElementById('orderForm').reset();
      editingOrderId = null;
      document.getElementById('saveOrderText').textContent = '💾 Guardar Pedido';
      document.getElementById('cancelEdit').style.display = 'none';
    }
  }
});

// Cerrar modal al hacer click fuera
window.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.classList.remove('active');
    document.getElementById('errorMessage').style.display = 'none';
  }
});

// ===== LOGIN ADMINISTRADOR =====
document.getElementById('loginBtn').addEventListener('click', () => {
  const email = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value;
  
  // Buscar si el usuario existe en la lista
  const userFound = ADMIN_USERS.find(user => 
    user.email === email && user.password === password
  );
  
  if (userFound) {
    // Login exitoso - Cerrar modal de login y mostrar panel completo
    loginModal.classList.remove('active');
    adminFullModal.classList.add('active');
    renderOrders();
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('adminEmail').value = '';
    document.getElementById('adminPassword').value = '';
  } else {
    // Credenciales incorrectas
    document.getElementById('errorMessage').style.display = 'block';
  }
});

// Login con Enter
document.getElementById('adminEmail').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('loginBtn').click();
  }
});

document.getElementById('adminPassword').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('loginBtn').click();
  }
});

// ===== BOTÓN CANCELAR EDICIÓN =====
document.getElementById('cancelEdit').addEventListener('click', () => {
  document.getElementById('orderForm').reset();
  editingOrderId = null;
  document.getElementById('saveOrderText').textContent = '💾 Guardar Pedido';
  document.getElementById('cancelEdit').style.display = 'none';
});

// ===== AGREGAR NUEVO PEDIDO =====
// (Ya no es necesario este botón, el formulario está siempre visible)

// ===== GUARDAR PEDIDO (CREAR O EDITAR) =====
document.getElementById('orderForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const order = {
    id: editingOrderId || Date.now(),
    logo: document.getElementById('logo').value,
    puntadas: document.getElementById('puntadas').value,
    cliente: document.getElementById('cliente').value,
    fechaEntrada: document.getElementById('fechaEntrada').value,
    fechaSalida: document.getElementById('fechaSalida').value,
    cantidad: document.getElementById('cantidadPrendas').value,
    notas: document.getElementById('notas').value
  };

  if (editingOrderId) {
    // Editar pedido existente
    const index = orders.findIndex(o => o.id === editingOrderId);
    orders[index] = order;
    alert('¡Pedido actualizado correctamente!');
  } else {
    // Crear nuevo pedido
    orders.push(order);
    alert('¡Pedido guardado correctamente!');
  }

  // Guardar en localStorage
  localStorage.setItem('orders', JSON.stringify(orders));
  
  // Limpiar formulario y actualizar tabla
  document.getElementById('orderForm').reset();
  editingOrderId = null;
  document.getElementById('saveOrderText').textContent = '💾 Guardar Pedido';
  document.getElementById('cancelEdit').style.display = 'none';
  renderOrders();
});

// ===== RENDERIZAR TABLA DE PEDIDOS =====
function renderOrders() {
  const tbody = document.getElementById('ordersTableBody');
  
  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #999;">No hay pedidos registrados</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.logo}</td>
      <td>${order.puntadas}</td>
      <td>${order.cliente}</td>
      <td>${formatDate(order.fechaEntrada)}</td>
      <td>${formatDate(order.fechaSalida)}</td>
      <td>${order.cantidad}</td>
      <td>
        <button class="btn-edit" onclick="editOrder(${order.id})">Editar</button>
        <button class="btn-delete" onclick="deleteOrder(${order.id})">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

// ===== FORMATEAR FECHA =====
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('es-AR', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  });
}

// ===== EDITAR PEDIDO =====
window.editOrder = function(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;
  
  editingOrderId = id;
  document.getElementById('saveOrderText').textContent = '✏️ Actualizar Pedido';
  document.getElementById('cancelEdit').style.display = 'block';
  
  document.getElementById('logo').value = order.logo;
  document.getElementById('puntadas').value = order.puntadas;
  document.getElementById('cliente').value = order.cliente;
  document.getElementById('fechaEntrada').value = order.fechaEntrada;
  document.getElementById('fechaSalida').value = order.fechaSalida;
  document.getElementById('cantidadPrendas').value = order.cantidad;
  document.getElementById('notas').value = order.notas || '';
  
  // Scroll al formulario
  document.querySelector('.admin-left-column').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ===== ELIMINAR PEDIDO =====
window.deleteOrder = function(id) {
  if (confirm('¿Estás seguro de eliminar este pedido?')) {
    orders = orders.filter(o => o.id !== id);
    localStorage.setItem('orders', JSON.stringify(orders));
    renderOrders();
    alert('Pedido eliminado correctamente');
  }
};

// ===== EXPORTAR A EXCEL =====
document.getElementById('exportBtn').addEventListener('click', () => {
  if (orders.length === 0) {
    alert('No hay pedidos para exportar');
    return;
  }

  // Preparar datos para Excel
  const excelData = orders.map(o => ({
    'Logo/Diseño': o.logo,
    'Puntadas': o.puntadas,
    'Cliente': o.cliente,
    'Fecha de Entrada': o.fechaEntrada,
    'Fecha de Salida': o.fechaSalida,
    'Cantidad de Prendas': o.cantidad,
    'Notas': o.notas || ''
  }));

  // Crear hoja de cálculo
  const ws = XLSX.utils.json_to_sheet(excelData);
  
  // Ajustar ancho de columnas
  const columnWidths = [
    { wch: 20 }, // Logo
    { wch: 12 }, // Puntadas
    { wch: 25 }, // Cliente
    { wch: 15 }, // Fecha Entrada
    { wch: 15 }, // Fecha Salida
    { wch: 15 }, // Cantidad
    { wch: 40 }  // Notas
  ];
  ws['!cols'] = columnWidths;

  // Crear libro de trabajo
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Pedidos');
  
  // Generar nombre de archivo con fecha actual
  const fecha = new Date().toISOString().split('T')[0];
  const filename = `Pedidos_Bordados_${fecha}.xlsx`;
  
  // Descargar archivo
  XLSX.writeFile(wb, filename);
});