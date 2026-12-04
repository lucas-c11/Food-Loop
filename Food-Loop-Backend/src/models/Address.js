const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
    {
        line1: {
            type: String,
            required: true
        },

        line2: String,
        line3: String,

        city: {
            type: String,
            required: true
        },
        state: {
            type: String,
            required: true
        },
        postalCode: {
            type: String,
            required: true
        }
    },
    { _id: false }
)

module.exports = addressSchema;