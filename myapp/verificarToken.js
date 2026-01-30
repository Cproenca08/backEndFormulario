const jwt = require('jsonwebtoken')

const senha = '1234'
function autenticarToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) {
        return res.status(401).json({ erro: 'Token não fornecido' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ erro: 'Formato de token inválido' });
    }
    try {
        const decoded = jwt.verify(token, senha);
        req.usuario = decoded; 
        next(); 
    } catch (err) {
        return res.status(401).json({ erro: 'Token inválido ou expirado' });
    }
}
module.exports ={autenticarToken}