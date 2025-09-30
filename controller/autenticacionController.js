const express = require('express');
const router = express.Router();  // Usar Router de Express
const { validarUsuario } = require('../model/userModel');

// Ruta para mostrar el formulario de inicio de sesión
router.get('/', (req, res) => {
  res.render('inicioSesion', { error: null });
});

// Ruta para mostrar el formulario de registro
router.get('/registro', (req, res) => {
  res.render('registro');  // Renderiza la página de registro
});

router.get('/iniciarSesion', (req, res) => {
  res.render('inicioSesion', { error: null });
});

// Ruta para procesar el ingreso de los usuarios
router.post('/ingresar', (req, res) => {
  const { usuario, clave } = req.body;
  const usuarioValido = validarUsuario(usuario, clave);

  if (usuarioValido) {
    res.render('panel', { usuario });
  } else {
    res.render('inicioSesion', { error: 'Usuario o contraseña incorrectos' });
  }
});

// Ruta para procesar el registro de nuevos usuarios
router.post('/registro', (req, res) => {
  const { usuario, correo, contrasenia } = req.body;
  // Redirigir con un mensaje de éxito
  res.render('inicioSesion', { success: 'Usuario registrado con éxito, por favor inicia sesión.' });
});


// Exportar el router correctamente
module.exports = router;
