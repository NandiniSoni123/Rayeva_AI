exports.calculateImpact = (product, quantity) => {

  const plasticFactor = 0.02;  
  const carbonFactor = 0.015;

  const plasticSaved = quantity * plasticFactor;
  const carbonAvoided = quantity * carbonFactor;

  const localImpact =
    "Local sourcing reduces transportation emissions and supports local suppliers.";

  const impactStatement = `
This order replaces traditional plastic products with sustainable alternatives.

Estimated impact:
Plastic saved: ${plasticSaved.toFixed(2)} kg
Carbon avoided: ${carbonAvoided.toFixed(2)} kg CO₂.

Local sourcing further reduces logistics emissions.
`;

  return {
    plasticSaved,
    carbonAvoided,
    localImpact,
    impactStatement
  };
};