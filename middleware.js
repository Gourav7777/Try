const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const token = req.headers.authorization.split(" ")[1];

  if (!token) {
    return res.status(400).json({ message: "Token not found" });
  }

  jwt.verify(token, "secret", function (err, decoded) {
    if (err) {
      return res.status(404).json({ message: "Invalid Token" });
    }

    if (decoded) {
      console.log(decoded);

      req.user = decoded;

      next();

      // return res.status(200).json({message:"token verified"})
    }
  });
}

module.exports = { verifyToken };
