const express = require("express")
const { createUser, loginUser} = require("../Controllers/user.controller")


const router = express.Router()


// /users/register

router.post("/register",  createUser )

// /users/login

router.post("/login", loginUser )

module.exports = router
