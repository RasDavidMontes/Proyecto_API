// Crear constantes
const express = require('express');
const app = express();
const morgan = require('morgan');

// Definir puerto de escucha del servidor
app.set('PORT', process.env.PORT || 13000);

// Middleware, secciones de código que permiten intercambiar información entre aplicaciones
app.use(morgan("dev"));
app.use(express.urlencoded({extend:false}));
app.use(express.json());

// Rutas que se usan en la aplicación
app.use(require('./routes/index'));
app.use('/api/movies', require('./routes/movies'));

// Iniciar el servidor
app.listen(app.get('PORT'), () => {
    console.log(`Server on port ${app.get('PORT')}`);
});

