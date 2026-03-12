const Product = require("../models/Product");
const { generateTags } = require("../services/aiService");

exports.createProduct = async (req, res) => {
  try {

   

    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        message: "Name and Description are required"
      });
    }

    const aiData = await generateTags(description);

    const product = new Product({
      name,
      description,
      category: aiData.category,
      subCategory: aiData.subCategory,
      sustainabilityFilters: aiData.sustainabilityFilters,
      tags: aiData.tags
    });

    await product.save();

    res.status(201).json(product);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Server Error" });

  }
};

