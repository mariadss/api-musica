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




/*POST - JSON
{
  "nomemusica": "Baile Inolvidable",
  "autor": "Bad Bunny",
  "link": "https://www.youtube.com/watch?v=uNGS7TjURaU"
}
  */



/*PUT - JSON
{
	"id": 2,
	"nomemusica": "DTmF Atualizada",
	"autor": "Bad Bunny",
  "link": "https://youtube.com/novo"
}
  */

