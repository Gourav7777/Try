const express = require("express")
const { createRestaurant, getRestaurant, updateRestaurant, deleteRestaurant } = require("../Controllers/restaurant.controller")
const { verifyToken } = require("../middleware")

const router = express.Router()

router.get("/", verifyToken, getRestaurant)


router.post("/", createRestaurant)

router.patch("/:id", updateRestaurant)


router.delete("/:id", deleteRestaurant)
module.exports = router
