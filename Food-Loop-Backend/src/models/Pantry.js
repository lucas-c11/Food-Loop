const mongoose = require("mongoose");

const contactSchema = require("./Contact")
const addressSchema = require("./Address")


const pantriesSchema = new mongoose.Schema(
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

        foodItems: {
            type: [String],
            default: []
        },

        certification: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Pantry", pantriesSchema);