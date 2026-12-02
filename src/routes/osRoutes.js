const OrdemServicoController = require('../controllers/OrdemServicoController');

function registrarRotasOs(router) {
  router.get('/os', OrdemServicoController.listar);
  router.post('/os', OrdemServicoController.criar);
}

module.exports = { registrarRotasOs };
