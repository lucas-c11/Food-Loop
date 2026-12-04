// src/middleware/validateObjectId.js
const mongoose = require("mongoose");

module.exports = (paramName) => (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params[paramName])) {
        return res.status(400).json({ error: `Invalid ${paramName}` });
    }
    next();
};