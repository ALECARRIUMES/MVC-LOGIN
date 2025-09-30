const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const autenticacionRouter = require('./controller/autenticacionController'); // Importa el router correctamente

const aplicacion = express();
aplicacion.set('view engine', 'ejs');
aplicacion.set('views', path.join(__dirname, 'view'));
aplicacion.use(express.static('public'));
aplicacion.use(bodyParser.urlencoded({ extended: true }));

// Usa el router correctamente aquí
aplicacion.use('/', autenticacionRouter); // Debe ser un router, no una función

aplicacion.listen(3000, () => {
  console.log('Servidor activo en http://localhost:3000');
});
