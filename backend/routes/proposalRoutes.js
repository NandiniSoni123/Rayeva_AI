const express = require("express");
const router = express.Router();

const {
  getProposals,
  createProposal,
  generateProposal
} = require("../controllers/proposalController");

router.get("/", getProposals);
router.post("/", createProposal);

module.exports = router;