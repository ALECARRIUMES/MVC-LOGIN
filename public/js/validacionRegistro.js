document.getElementById('formRegistro').addEventListener('submit', function(e) {
    const usuario = document.getElementById('usuario').value;
    const correo = document.getElementById('correo').value;
    const contrasenia = document.getElementById('contrasenia').value;

    // Validación de nombre de usuario
    const usuarioRegex = /^[a-zA-Z0-9_]+$/;
    if (!usuarioRegex.test(usuario)) {
        alert("El nombre de usuario solo puede contener letras, números y guiones bajos.");
        e.preventDefault();
        return;
    }

    // Validación de correo
    const correoRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!correoRegex.test(correo)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        e.preventDefault();
        return;
    }

    // Validación de contraseña (mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula, 1 número)
    const contraseniaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!contraseniaRegex.test(contrasenia)) {
        alert("La contraseña debe tener al menos 8 caracteres, incluyendo al menos una mayúscula, una minúscula y un número.");
        e.preventDefault();
        return;
    }
});
