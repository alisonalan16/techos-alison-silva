const OrdemServicoController = require('../controllers/OrdemServicoController');
const autenticarToken = require('../middlewares/authMiddleware'); // ajuste o nome do arquivo se for diferente

function registrarRotasOs(router) {
  router.get('/os', autenticarToken, OrdemServicoController.listar);
  router.get('/os/:id', autenticarToken, OrdemServicoController.buscarPorId);
  router.post('/os', autenticarToken, OrdemServicoController.criar);
  router.patch('/os/:id', autenticarToken, OrdemServicoController.atualizarStatus);
  router.delete('/os/:id', autenticarToken, OrdemServicoController.remover);
}

module.exports = { registrarRotasOs };
