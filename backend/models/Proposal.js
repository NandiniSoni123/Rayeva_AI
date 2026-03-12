const mongoose = require("mongoose");

const proposalSchema = new mongoose.Schema({

  company: String,
  product: String,
  quantity: Number,

  productMix: [
    {
      product: String,
      quantity: Number,
      description: String
    }
  ],

  budgetAllocation: Object,

  costBreakdown: [
    {
      product: String,
      qty: Number,
      unitCost: Number,
      total: Number
    }
  ],

  impactSummary: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Proposal", proposalSchema);