const express = require('express');
const router = express.Router();
const MusicaController = require('../controllers/musicasController');

// ROTAS
router.get('/', MusicaController.listarTodos);                    ///musicas
router.get('/nome/:nome', MusicaController.buscarPorNome);       // /musicas/nome/pay
router.get('/:id', MusicaController.buscarPorId);                // /musicas/1
router.post('/', MusicaController.criar);                        ///musicas
router.put('/:id', MusicaController.atualizar);                  ///musicas/1
router.delete('/:id', MusicaController.deletar);                 ///musicas/1

module.exports = router;
