import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  // "bearer <token>"
  const bearerToken = req.headers.authorization;
  console.log("bearerToken", bearerToken);

  if (!bearerToken || !bearerToken.startsWith("Bearer")) {
    return res.status(401).json({
      message: "Authorization token missing",
    });
  }

  const token = bearerToken.split(" ")[1];
  console.log(token);

  try {
    const decodedJson = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decodedJson", decodedJson); // decoded json

    req.user = decodedJson;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;
