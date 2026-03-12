const Proposal = require("../models/Proposal");
const { generateAIProposal } = require("../services/proposalAIService");
const Report = require("../models/Report");
const { calculateImpact } = require("../services/reportService");

exports.getProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find().sort({ createdAt: -1 });
    res.json(proposals);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch proposals" });
  }
};

exports.createProposal = async (req, res) => {
  try {

    const aiData = await generateAIProposal(req.body);

    const proposal = new Proposal({
      company: req.body.company,
      product: req.body.product,
      quantity: req.body.quantity,
      ...aiData
    });

    const saved = await proposal.save();

    res.json(saved);

    const impact = calculateImpact(req.body.product, req.body.quantity);

    await Report.create({
      proposalId: saved._id,
      ...impact
});

  } catch (error) {
    console.log("AI ERROR:", error);
    res.status(500).json({ message: "AI generation failed" });
  }
};