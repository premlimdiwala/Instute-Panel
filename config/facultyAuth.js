const jwt = require("jsonwebtoken");

module.exports = async (req, res, next) => {
    let authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ msg: "Invalid or Missing Token" });
    }

    try {
        let token = authHeader.split(" ")[1];
        let verifyToken = await jwt.verify(token,process.env.FACULTY_JWT_SECRET);

        req.faculty = verifyToken; // attach decoded token to request
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Invalid Token" });
    }
};
