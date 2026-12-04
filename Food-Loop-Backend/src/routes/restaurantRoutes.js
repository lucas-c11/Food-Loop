const express = require("express");
const Restaurant = require("../models/Restaurant");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// get all restaurants
router.get("/", async (req, res) => {
    try {
        const restaurants = await Restaurant.find();

        res.json(restaurants);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// make a new restaurant
router.post("/", async (req, res) => {
    try {
        const restaurant = await Restaurant.create(req.body);

        res.status(201).json(restaurant);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// get one restaurant
router.get("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        res.json(restaurant);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// update restaurant info
router.patch("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        res.json(restaurant);

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// delete restaurant
router.delete("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(
            req.params.id
        );

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        res.json({
            message: "Restaurant deleted"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});


module.exports = router;