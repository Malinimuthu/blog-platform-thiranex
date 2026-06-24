const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // Request header-ல இருந்து டோக்கனை எடுக்குறோம்
  const token = req.header('Authorization')?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Token illai. Login panniட்டு வாங்க." });
  }

  try {
    // டோக்கனை வெரிஃபை பண்றோம்
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // பயனர் விபரங்களை ரிக்வஸ்ட்டில் சேர்க்கிறோம்
    next(); // அடுத்த ஸ்டெப்புக்கு போக அனுமதி தர்றோம்
  } catch (error) {
    res.status(401).json({ message: "Invalid Token. Marupadiyum login pannunga." });
  }
};

module.exports = authMiddleware;