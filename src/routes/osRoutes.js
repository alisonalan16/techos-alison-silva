const OrdemServicoController = require('../controllers/OrdemServicoController');

function registrarRotasOs(router) {
  router.get('/os', OrdemServicoController.listar);
  router.get('/os/:id', OrdemServicoController.buscarPorId);
  router.post('/os', OrdemServicoController.criar);
  router.patch('/os/:id', OrdemServicoController.atualizarStatus);
  router.delete('/os/:id', OrdemServicoController.remover);
}

module.exports = { registrarRotasOs };
