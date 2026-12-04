const mongoose = require("mongoose");

const contactSchema = require("./Contact")
const addressSchema = require("./Address")

const restaurantSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        address: {
            type: addressSchema,
            required: true
        },

        contacts: {
            type: [contactSchema],
            default: []
        },

        manager: contactSchema,

        foodItems: {
            type: [String],
            default: []
        },

        einCertifications: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Restaurant", restaurantSchema);