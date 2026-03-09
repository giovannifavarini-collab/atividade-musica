const express = require('express');
const router = express.Router();
const controller = require('../controllers/musicaController');

router.get('/', controller.listarTodos);
router.get('/:id', controller.buscarPorId);
router.get('/genero/:genero', controller.buscarPorGenero);

router.post('/', controller.criar);

router.put('/:id', controller.atualizar);

router.delete('/:id', controller.deletar);

module.exports = router;