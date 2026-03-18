const {Router} = require('express');
const router =Router();

// routes = ruta de conexión alos archivos que se requieran

// se crea ruta cin  petición del getm hacia la ruta del proyecto u debe respnder con ...
router.get( '/', (reg, res) => {
    res.json({
        tittle: "Hello word"
    });
} )

module.exports = router; // Se exporta la ruta cuando se requiera en otras secciones
