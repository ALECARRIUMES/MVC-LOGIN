const bcrypt = require('bcryptjs');

// Lista de usuarios simulados (en una base de datos, las contraseñas deberían estar hasheadas)
const usuarios = [
  { usuario: 'ALE', clave: '$2a$10$6jD3Hq5I0U6EO4nMceTOjeo/PJ5FYrcy5pWwOfPY7UM9f6sRzVHLK' },  // Contraseña '12345'
  { usuario: 'admin', clave: '$2a$10$5xNr1JmYpXlMfO9yZPivouq6wM6N0tr9XZzJVV4blXoHjehdG5sDi' }  // Contraseña 'admin'
];

async function validarUsuario(usuario, clave) {
  const usuarioEncontrado = usuarios.find(u => u.usuario === usuario);

  if (usuarioEncontrado) {
    // Comparar la clave ingresada con el hash almacenado
    const esValido = await bcrypt.compare(clave, usuarioEncontrado.clave);
    return esValido;  // Retorna true si las contraseñas coinciden, false si no
  }

  return false;
}

module.exports = { validarUsuario };
