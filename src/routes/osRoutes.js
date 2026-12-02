// Rotas base da camada MVC (integração Express será aprofundada na Sprint 3)
const OrdemServicoController = require('../controllers/OrdemServicoController');

const osController = new OrdemServicoController();

function registrarRotasOs(router) {
  router.get('/os', (req, res) => {
    res.status(200).json({ sucesso: true, dados: osController.listarTodas() });
  });

  router.post('/os', (req, res) => {
    const criada = osController.criar(req.body);
    res.status(201).json({ sucesso: true, dados: criada });
  });
}

module.exports = { registrarRotasOs, osController };
