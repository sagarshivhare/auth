import jwt from "jsonwebtoken";

export default (req, res, next) => {

  const token = req.header("Authorization");
  if(!token) return res.status(401).json({msg: "no token, authorization failed"});

  // const token = authHeader.split(" ")[1];
  // console.log(token);
  // if (!token) return res.status(401).json({ msg: "Token missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ msg: "token is not valid" });
  }
};
