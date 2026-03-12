const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String
    },

    subCategory: {
      type:String
    },

    sustainabilityFilters: [
      {
      type:String
    }
  ],

    tags: [
      {
        type: String
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);