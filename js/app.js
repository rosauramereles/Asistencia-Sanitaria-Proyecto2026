// Base de datos simulada en memoria
const usuarios = [
  { email: "test@ejemplo.com", password: "Password123*", rol: "familiar", nombre: "Usuario Test" }
];

let rolSeleccionadoActual = 'familiar';

// Ocultar todas las secciones principales
function ocultarSecciones() {
  const secciones = document.querySelectorAll('.step-screen');
  secciones.forEach(sec => sec.classList.add('hidden'));
}

// Ocultar mensajes de alerta
function ocultarAlertas() {
  document.querySelectorAll('.alert-msg').forEach(alert => {
    alert.classList.add('hidden');
    alert.textContent = '';
  });
}

// Muestra una alerta específica
function mostrarAlerta(idAlert, mensaje, esError = true) {
  const alertDiv = document.getElementById(idAlert);
  alertDiv.textContent = mensaje;
  alertDiv.className = esError ? "alert-msg error" : "alert-msg success";
  alertDiv.classList.remove('hidden');
}

// 1. Selección de Rol inicial
function seleccionarRol(rol) {
  rolSeleccionadoActual = rol;
  ocultarSecciones();
  ocultarAlertas();
  document.getElementById('pantalla-login').classList.remove('hidden');
}

// Volver al menú inicial de roles
function volverInicio() {
  ocultarSecciones();
  ocultarAlertas();
  document.getElementById('pantalla-inicio').classList.remove('hidden');
}

// Ir al formulario de registro según el rol seleccionado previamente
function mostrarRegistroDesdeLogin() {
  ocultarSecciones();
  ocultarAlertas();
  if (rolSeleccionadoActual === 'familiar') {
    document.getElementById('pantalla-reg-familiar').classList.remove('hidden');
  } else {
    document.getElementById('pantalla-reg-asistente').classList.remove('hidden');
  }
}

// Volver al login
function volverLogin() {
  ocultarSecciones();
  ocultarAlertas();
  document.getElementById('pantalla-login').classList.remove('hidden');
}

// Validar Contraseña (Mínimo 10 caracteres, 1 Mayúscula, 1 Minúscula, 1 Símbolo: @, #, *)
function validarPassword(pass) {
  if (pass.length < 10) return false;
  const tieneMayus = /[A-Z]/.test(pass);
  const tieneMinus = /[a-z]/.test(pass);
  const tieneSimbolo = /[@#*]/.test(pass);
  return tieneMayus && tieneMinus && tieneSimbolo;
}

// --- HISTORIA DE USUARIO: LOGIN ---
function handleLogin(event) {
  event.preventDefault();
  ocultarAlertas();

  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-password').value;

  const user = usuarios.find(u => u.email === email && u.password === pass);

  if (user) {
    document.getElementById('user-greeting').textContent = `Hola, ${user.nombre}`;
    ocultarSecciones();
    document.getElementById('pantalla-dashboard').classList.remove('hidden');
  } else {
    mostrarAlerta('login-alert', 'Correo o contraseña incorrectos', true);
  }
}

// --- HISTORIA DE USUARIO: REGISTRO FAMILIAR ---
function handleRegistroFamiliar(event) {
  event.preventDefault();
  ocultarAlertas();

  const nombre = document.getElementById('fam-nombre').value;
  const apellido = document.getElementById('fam-apellido').value;
  const email = document.getElementById('fam-email').value;
  const pass = document.getElementById('fam-password').value;

  if (usuarios.some(u => u.email === email)) {
    mostrarAlerta('reg-fam-alert', 'el usuario ya existe', true);
    return;
  }

  if (!validarPassword(pass)) {
    mostrarAlerta('reg-fam-alert', 'La contraseña debe tener mínimo 10 caracteres, una mayúscula, una minúscula y un símbolo (@,#,*).', true);
    return;
  }

  // Guardar usuario
  usuarios.push({ email, password: pass, rol: 'familiar', nombre: `${nombre} ${apellido}` });

  // Redirige automáticamente a la pantalla de inicio con la sesión activa
  document.getElementById('user-greeting').textContent = `Hola, ${nombre}`;
  ocultarSecciones();
  document.getElementById('pantalla-dashboard').classList.remove('hidden');
}

// --- HISTORIA DE USUARIO: REGISTRO ASISTENTE SANITARIO ---
function handleRegistroAsistente(event) {
  event.preventDefault();
  ocultarAlertas();

  const nombre = document.getElementById('asis-nombre').value;
  const apellido = document.getElementById('asis-apellido').value;
  const telefono = document.getElementById('asis-telefono').value;
  const email = document.getElementById('asis-email').value;
  const pass = document.getElementById('asis-password').value;

  if (usuarios.some(u => u.email === email)) {
    mostrarAlerta('reg-asis-alert', 'El usuario ya existe', true);
    return;
  }

  if (!validarPassword(pass)) {
    mostrarAlerta('reg-asis-alert', 'La contraseña debe tener mínimo 10 caracteres, una mayúscula, una minúscula y un símbolo (@,#,*).', true);
    return;
  }

  // Solicitar Ubicación activa
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => { console.log("Ubicación capturada", pos); },
      (err) => { alert("Atención: Sin ubicación activa no aparecerás en las búsquedas."); }
    );
  }

  usuarios.push({ email, password: pass, rol: 'asistente', nombre: `${nombre} ${apellido}`, telefono });

  mostrarAlerta('reg-asis-alert', 'Registro exitoso. Revisá tu correo para activar tu cuenta.', false);
  document.getElementById('form-reg-asistente').reset();
}

// --- CERRAR SESIÓN EN CUALQUIER MOMENTO ---
function cerrarSesion() {
  volverInicio();
}

// --- NAVEGACIÓN BOTTOM NAV ---
function cambiarTab(tabNombre, btnSeleccionado) {
  document.querySelectorAll('.tab-content').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`vista-${tabNombre}`).classList.remove('hidden');
  btnSeleccionado.classList.add('active');
}