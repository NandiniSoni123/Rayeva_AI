const Report = require("../models/Report");
const { calculateImpact } = require("../services/reportService");

exports.createReport = async (req, res) => {

  try {

    const { proposalId, product, quantity } = req.body;

    const impact = calculateImpact(product, quantity);

    const report = new Report({
      proposalId,
      ...impact
    });

    const saved = await report.save();

    res.json(saved);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

exports.getReports = async (req, res) => {

  const reports = await Report.find();

  res.json(reports);

};