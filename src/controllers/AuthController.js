const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {
  constructor(db) {
    // Recebe o pool/conexão do mysql2 (ex.: promise() ou query)
    this.db = db;
  }

  login = async (req, res) => {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        return res.status(400).json({
          sucesso: false,
          mensagem: 'E-mail e senha são obrigatórios.',
          dados: null
        });
      }

      const [rows] = await this.db.query(
        'SELECT id, nome, email, senha_hash, perfil, ativo FROM usuarios WHERE email = ? LIMIT 1',
        [email]
      );

      const usuario = rows[0];

      if (!usuario) {
        return res.status(401).json({
          sucesso: false,
          mensagem: 'Credenciais inválidas.',
          dados: null
        });
      }

      if (usuario.ativo === 0 || usuario.ativo === false) {
        return res.status(403).json({
          sucesso: false,
          mensagem: 'Usuário inativo.',
          dados: null
        });
      }

      const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
      if (!senhaValida) {
        return res.status(401).json({
          sucesso: false,
          mensagem: 'Credenciais inválidas.',
          dados: null
        });
      }

      const token = jwt.sign(
        {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          perfil: usuario.perfil
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
      );

      return res.status(200).json({
        sucesso: true,
        mensagem: 'Autenticação realizada com sucesso.',
        dados: {
          token,
          usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            perfil: usuario.perfil
          }
        }
      });
    } catch (error) {
      console.error('Erro no login:', error);
      return res.status(500).json({
        sucesso: false,
        mensagem: 'Erro interno ao processar o login.',
        dados: null
      });
    }
  };
}

module.exports = AuthController;
