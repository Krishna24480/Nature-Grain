const express = require("express");
const router = express.Router();
const { registerMember } = require("../controllers/memberController");

router.post("/register", registerMember);

module.exports = router;