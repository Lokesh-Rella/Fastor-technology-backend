const jwt = require('jsonwebtoken');


module.exports = function protect(req, res, next) {
const header = req.headers.authorization || '';
const [, token] = header.split(' ');
if (!token) return res.status(401).json({ message: 'Not authorized, no token provided' });
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded.id;
next();
} catch (e) {
return res.status(401).json({ message: 'Not authorized, token failed' });
}
};