exports.processSupportQuery = async (message) => {

  const msg = message.toLowerCase();

  if (msg.includes("order status")) {

    return {
      intent: "order_status",
      response: "Your order is currently being processed and will be shipped soon."
    };

  }

  if (msg.includes("return")) {

    return {
      intent: "return_policy",
      response:
        "Our return policy allows returns within 7 days of delivery if the product is unused."
    };

  }

  if (msg.includes("refund")) {

    return {
      intent: "escalation",
      response:
        "Your issue has been escalated to our support team. A human agent will contact you shortly."
    };

  }

  return {
    intent: "general_query",
    response: "Thank you for contacting support. Please provide more details."
  };

};