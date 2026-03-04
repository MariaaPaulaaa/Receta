const jwt = require('jsonwebtoken');

// Este es el "Cadenero"
const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    
    if (!authHeader) {
        return res.status(403).json({ mensaje: 'No hay token, permiso denegado' });
    }

    
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(403).json({ mensaje: 'Formato de token inválido' });
    } 

    
    jwt.verify(token, process.env.JWT_SECRET, (err, userDecodificado) => {
        if (err) {
            return res.status(401).json({ mensaje: 'Token inválido o expirado' });
        } 

        
        req.user = userDecodificado;
        
        
        next(); 
    });
};

module.exports = verificarToken;