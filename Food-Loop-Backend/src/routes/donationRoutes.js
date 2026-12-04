const express = require("express");
const mongoose = require("mongoose");
const Donation = require("../models/Donation");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

// Get all donations
router.get("/", async (req, res) => {
    try {
        const donations = await Donation
            .find()
            .populate("restaurantId")
            .populate("pantryId");

        res.json(donations);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});



// get donations from one restaurant
router.get("/restaurant/:restaurantId", validateObjectId("restaurantId"), async (req, res) => {
    try {
        const donations = await Donation.find({
            restaurantId: req.params.restaurantId
        })
            .populate("restaurantId")
            .populate("pantryId")
        res.json(donations);
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

// get completed donations from one restaurant
router.get("/restaurant/:restaurantId/completed", validateObjectId("restaurantId"), async (req, res) => {
    try {
        const donations = await Donation.find({
            restaurantId: req.params.restaurantId,
            status: "complete"
        })
            .populate("restaurantId")
            .populate("pantryId")
        res.json(donations)
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

// get donations from one pantry
router.get("/pantry/:pantryId", validateObjectId("pantryId"), async (req, res) => {
    try {
        const donations = await Donation.find({
            pantryId: req.params.pantryId
        })
            .populate("restaurantId")
            .populate("pantryId")
        res.json(donations);
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

// get completed donations from one pantry
router.get("/pantry/:pantryId/completed", validateObjectId("pantryId"), async (req, res) => {
    try {
        const donations = await Donation.find({
            pantryId: req.params.pantryId,
            status: "complete"
        })
            .populate("restaurantId")
            .populate("pantryId")
        res.json(donations)
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})

// Get available food to pickup
router.get("/available", async (req, res) => {
    try{
        const donations = await Donation.find({
            status: "available"
        })
            .populate("restaurantId")
        res.json(donations);
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
});

// Claim a donation
router.patch("/:id/claim", validateObjectId("id"), async (req, res) => {
    try {
        const { pantryId } = req.body;
        if (!pantryId) {
            return res.status(400).json({
                message: "pantryId is required"
            });
        }
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "available"
            },
            {
                pantryId: pantryId,
                status: "claimed"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found or already claimed"
            })
        }

        res.json(donation);
    } catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
})

// Cancel a donation claim

router.patch("/:id/cancel", validateObjectId("id"), async (req, res) => {
    try {
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "claimed"
            },
            {
                pantryId: null,
                status: "available"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found or not claimed"
            })
        }

        res.json(donation);
    } catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
})

// Complete a donation
router.patch("/:id/complete", validateObjectId("id"), async (req, res) => {
    try {
        const donation = await Donation.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "claimed"
            },
            {
                status: "complete"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            })
        }
        res.json(donation);
    } catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
})

// Make a donation
router.post("/", async (req, res) => {
    try {
        const { restaurantId, foodItem } = req.body;

        if (!mongoose.isValidObjectId(restaurantId)) {
            return res.status(400).json({
                error: "restaurantId must be a valid ID"
            });
        }

        if (!foodItem || foodItem.amount <= 0) {
            return res.status(400).json({
                error: "foodItem needs a name and a positive numeric amount"
            });
        }

        if (!restaurantId || !foodItem?.name || !foodItem?.amount) {
            return res.status(400).json({
                error: "restaurantId, foodItem.name, and foodItem.amount are required"
            });
        }

        const donation = await Donation.create({
            restaurantId,
            foodItem: {
                name: foodItem.name.trim(),
                amount: foodItem.amount,
                ingredients: foodItem.ingredients ?? [],
                picture: foodItem.picture ?? null
            }
        });

        res.status(201).json(donation);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// update a donation
router.patch("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const { status } = req.body;
        if(status){
            return res.status(400).json({
                message: "Cannot change donation status"
            })
        }
        const donation = await Donation.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }
        res.json(donation);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// delete a donation
router.delete("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const donation = await Donation.findByIdAndDelete(
            req.params.id
        );

        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }

        res.json({
            message: "Donation deleted"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Get one donation
router.get("/:id", validateObjectId("id"), async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id)
            .populate("restaurantId")
            .populate("pantryId");
        if (!donation) {
            return res.status(404).json({
                message: "Donation not found"
            });
        }
        res.json(donation);
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
});
module.exports = router;