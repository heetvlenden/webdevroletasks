const jwt = require("jsonwebtoken");

exports.auth = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token missing",
      });
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = payload.id;   // clean & usable
      next();
    } catch (e) {
      return res.status(401).json({
        success: false,
        message: "Token is invalid",
      });
    }

  } catch (e) {
    return res.status(401).json({
      success: false,
      message: "Something went wrong while verifying token",
      error: e.message,
    });
  }
};
