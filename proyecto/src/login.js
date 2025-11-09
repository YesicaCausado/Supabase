// src/login.js
import { supabase } from './supabase.js';
import { mostrarRegistro } from './register.js';
import { mostrarAdmin } from './admin.js';
import { mostrarMVP } from './mvp.js';
import { cargarMenu } from './main.js';

export function mostrarLogin() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <section>
      <h2>Iniciar Sesión</h2>
      <form id="login-form">
        <input type="email" name="correo" placeholder="Correo" required />
        <input type="password" name="password" placeholder="Contraseña" required />
        <button type="submit" class="button-primary">Ingresar</button>
      </form>
      <p id="error" class="mensaje-error" style="display:none;"></p>
      <div style="margin-top: 1rem; text-align: center;">
        <p style="margin-bottom: 0.5rem;">¿No tienes una cuenta?</p>
        <button id="ir-registro" class="button-secondary">Crear cuenta nueva</button>
      </div>
    </section>
  `;

const form = document.getElementById('login-form');
const errorMsg = document.getElementById('error');
const irRegistro = document.getElementById('ir-registro');

// Ir al registro
irRegistro.addEventListener('click', () => {
mostrarRegistro();
});

// Enviar login
form.addEventListener('submit', async (e) => {
  errorMsg.style.display = 'none';
  e.preventDefault();
  const correo = form.correo.value.trim();
  const password = form.password.value.trim();

  if (!correo || !password) {
    errorMsg.textContent = 'Por favor completa todos los campos.';
    errorMsg.style.display = 'block';
    return;
  }

  // 🔐 Iniciar sesión en Supabase
  const { data, error } = await supabase.auth.signInWithPassword({
    email: correo,
    password: password
  });

  if (error) {
    errorMsg.textContent = 'Error al iniciar sesión: ' + error.message;
    errorMsg.style.display = 'block';
    return;
  }

  // ✅ Usuario autenticado y redirigir
  console.log('Usuario logueado:', data.user);
  
  // Verificar si es administrador y redirigir
  if (data.user.email === "yesica.causadoa@uniagustiniana.edu.co") {
    await cargarMenu(); // Actualizar el menú primero
    mostrarAdmin(); // Redirigir al panel de admin
  } else {
    await cargarMenu(); // Actualizar el menú primero
    mostrarMVP(); // Redirigir a la página de actividades
  }
});
}