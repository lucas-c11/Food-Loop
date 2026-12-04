const express = require("express");
const Pantry = require("../models/Pantry");
const validateObjectId = require("../middleware/validateObjectId");


const router = express.Router();


// get all pantries
router.get("/", async (req, res) => {
    try {
        const pantries = await Pantry.find();

        res.json(pantries);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// add new pantry
router.post("/", async (req, res) => {
    try {
        const pantry = await Pantry.create(req.body);

        res.status(201).json(pantry);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// get one pantry
router.get("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const pantry = await Pantry.findById(req.params.id);

        if (!pantry) {
            return res.status(404).json({
                message: "Pantry not found"
            });
        }

        res.json(pantry);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});



// update one pantry data
router.patch("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const pantry = await Pantry.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!pantry) {
            return res.status(404).json({
                message: "Pantry not found"
            });
        }

        res.json(pantry);

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// delete a pantry
router.delete("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const pantry = await Pantry.findByIdAndDelete(
            req.params.id
        );

        if (!pantry) {
            return res.status(404).json({
                message: "Pantry not found"
            });
        }

        res.json({
            message: "Pantry deleted"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


module.exports = router;