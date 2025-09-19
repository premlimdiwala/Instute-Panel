const jwt = require('jsonwebtoken');
const adminModel = require('../models/admin.model');

module.exports = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Missing or invalid token" });
    }

    try {
        const token = authHeader.split(" ")[1];
        const verifyToken = jwt.verify(token, process.env.ADMIN_JWT_SECRET);

        // FIX: your token contains AdminData, so extract correctly
        const adminId = verifyToken.AdminData ? verifyToken.AdminData._id : verifyToken._id;
        const admin = await adminModel.findById(adminId);

        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        req.user = { adminData: admin };
        next();
    } catch (err) {
        console.error("JWT Verify Error:", err.message);
        res.status(401).json({ message: "Invalid token" });
    }
};
