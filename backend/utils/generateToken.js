const jwt = require("jsonwebtoken");

function generateTokenAndSetCookie(userId, res) {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // prod me true (HTTPS)
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
}

module.exports = generateTokenAndSetCookie;
