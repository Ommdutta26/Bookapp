const User = require('../Schema/User');
const jwt = require('jsonwebtoken');

module.exports.isAuthenticated = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization && req.headers.authorization.split(' ')[1]);

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user=await User.findById(decoded.userId).select('-password')
    if(!user){
        return res.status(400).json({message:"User does not exist "})
    }
    req.user = user
    next();
  } catch (error) {
    console.error('Authentication error:', error.message);
    return res.status(401).json({ message: 'User authentication failed' });
  }
};
