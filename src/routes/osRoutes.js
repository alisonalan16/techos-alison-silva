const OrdemServicoController = require('../controllers/OrdemServicoController');

function registrarRotasOs(router) {
  router.get('/os', OrdemServicoController.listar);
  router.get('/os/:id', OrdemServicoController.buscarPorId);
  router.post('/os', OrdemServicoController.criar);
}

module.exports = { registrarRotasOs };
