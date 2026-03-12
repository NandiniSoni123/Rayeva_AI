const express = require("express");

const router = express.Router();

const { handleMessage } = require("../controllers/supportController");

router.post("/message", handleMessage);

module.exports = router;