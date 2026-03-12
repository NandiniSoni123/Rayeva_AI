const Product = require("../models/Product");
const Proposal = require("../models/Proposal");
const Report = require("../models/Report");
const { generateDashboardInsights } = require("../services/dashboardAIService");

exports.getDashboardData = async (req, res) => {

  try {

    const totalProducts = await Product.countDocuments();

    const activeProposals = await Proposal.countDocuments({
      status: "active"
    });


    const reports = await Report.find();

    let plasticSaved = 0;
    let carbonAvoided = 0;

    reports.forEach(r => {
      plasticSaved += r.plasticSaved || 0;
      carbonAvoided += r.carbonAvoided || 0;
    });

    const aiInsights = await generateDashboardInsights({
      totalProducts,
      activeProposals,
      plasticSaved,
      carbonAvoided
    });

    res.json({
      totalProducts,
      activeProposals,
      plasticSaved,
      carbonAvoided,
      aiInsights
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};