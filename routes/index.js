var express = require('express');
var router = express.Router();
var axios = require('axios');

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Gestor de fotos' });
});

router.get('/photos/add', function (req, res, next) {
  res.render('fotos_formulario', { title: 'Añadir fotos' });
});

//POST
router.post('/photos/save', async function (req,
  res, next) {
  let { title, description, rate } = req.body
  const URL =
    'http://localhost:4444/fotos/save'
  let data = {
    titulo: title,
    descripcion: description,
    calificacion: rate,
    ruta: ''
  }
  const config = {
    proxy: {
      host: 'localhost',
      port: 4444
    }
  }
  const response = await axios.post(URL, data, config);

  if (response.status == '200' &&
    response.statusText == 'OK') {
    res.redirect('/photos/add')
  } else {
    res.redirect('/')
  }
});

//GET TODO
router.get('/photos/list', async function (req, res, next) {
  const URL = 'http://localhost:4444/fotos/findAll/json';

  const response = await axios.get(URL);

  res.render('fotos_lista', { fotos: response.data });
});

//GET POR RANGO
router.get('/photos/search-range/results', async function (req, res) {
  let { lower, higher } = req.query;

  const URL = `http://localhost:4444/fotos/findAllByRate/json?lower=${lower}&higher=${higher}`;

  const response = await axios.get(URL);

  res.render('fotos_lista', { fotos: response.data });
});

router.get('/photos/search-range', function(req, res) {
    res.render('foto_buscar_rango'); // te puedo generar esta vista si quieres
});

//GET ID AL UPDATE
router.get('/photos/edit/:id', async function (req, res) {
  
  let id = req.params.id;

  const URL = `http://localhost:4444/fotos/findAllById/${id}/json`;

  const response = await axios.get(URL);

  res.render('foto_editar', { foto: response.data[0] });
});

//PUT, UPDATE
router.post('/photos/update', async function (req, res) {
  let { id, title, description, rate, ruta } = req.body;

  const URL = 'http://localhost:4444/fotos/update';

  const data = {
    id,
    titulo: title,
    descripcion: description,
    calificacion: rate,
    ruta
  };

  const response = await axios.put(URL, data);

  res.redirect('/photos/list');
});

//ELIMINAR
router.get('/photos/delete/:id', async function (req, res) {
  let { id } = req.params;

  const URL = `http://localhost:4444/fotos/delete/${id}`;

  await axios.delete(URL);

  res.redirect('/photos/list');
});


module.exports = router;
