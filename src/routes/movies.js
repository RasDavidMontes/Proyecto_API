// Almacena todas las acciones que se van a usar en la API

const {Router} = require('express');
const res=require('express/lib/response');
const router=Router();
const_=require('underscore');

const movies = require('../sample.json');
console.log(movies);

// router.get --> es la solicitud de carga de los datos contenidos en  el arreglo movies
// Se define la ruta get pata la rutaRaiz del servidor y se hace el cargue como segu??....
router.get('/', (req, res) => {
    res.json(movies); // Es una repuesta tipo Json que carga el arreglo de películas
});

// Agrega un registro a la DB
router.post('/', (req, res) => {
    //console.log(req.body);
    const {title, director, year, raiting}= req.body; // Almacena los datos
    if( title && director && year && raiting){ // Comprovar que los datos existen
        const id = movies.length + 1; // Se asigna un ID autoincrementable
        const newMovie = {...req.body, id}; // Se agrega el id al nuevo objeto
        console.log(newMovie); // Mostrar en consola el nuevo objeto almacenado
        movies.push(newMovie); // Se guarda el objeto en la DB
        res.json(movies);
    }else{
        res.status(500).json({error:'No se pudo agregar el registro.'});
    }
});

// Eliminar un registro de la DB
router.delete('/:id', (req,res) => {
    const{id} = req.params; // Captura lo que trae la url id
    let indexToRemove = -1; // Variable de ámbito locar para asignación temporal de datos
    movies.forEach( (movie,i) => {
        if(movie.id == id){
            indexToRemove = i;
        }
    });
    if(indexToRemove!= -1){
        movies.slice(indexToRemove, 1);
        res.json({message: 'Objeto eliminado con éxito.'})
    }else{
        res.status(404).json({error: 'Objeto no eliminado, no se encontró.'})
    }

});


// Actualizar un registro de la DB
router.put('/:id', (req, res) => {
    const { id } = req.params;       // Captura el id desde la URL
    const nuevosDatos = req.body;    // Captura los datos enviados en el body

    // Buscar la película por id
    let indexToUpdate = movies.findIndex(movie => movie.id == id);

    if (indexToUpdate !== -1) {
        // Sobrescribe los datos existentes con los nuevos
        movies[indexToUpdate] = {
            ...movies[indexToUpdate],
            ...nuevosDatos
        };

        res.json({
            message: 'Objeto actualizado con éxito.',
            movie: movies[indexToUpdate]
        });
    } else {
        res.status(404).json({ error: 'Objeto no encontrado, no se pudo actualizar.' });
    }
});




module.exports = router;

