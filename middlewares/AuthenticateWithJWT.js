const jwt = require('jsonwebtoken');

// req - request
// res - response
// next - next middleware functon in the chain, or if no middleware functions left, the route function itself
function AuthenticateWithJWT(req, res, next) {

    const authHeader = req.headers.authorization; // extract out "Bearer XYZ"
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            "message":"Authorization header not found or Bearer not found"
        })
    }
    
    // authHeader will store "Bearer <JWT>"
    const token = authHeader.split(" ")[1];

    try {
        // jwt.verify will return the claims portion of the jwt
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.userId;
        // save it to the req so that the route function has access to it
        req.userId = userId;
        next();
    } catch (e) {
        return res.status(400).json({
            'message':e.message
        })
    }
}

module.exports = AuthenticateWithJWT;