const SupportConversation = require("../models/Support");
const { processSupportQuery } = require("../services/supportService");

exports.handleMessage = async (req, res) => {

  try {

    const { message } = req.body;

    const result = await processSupportQuery(message);

    const log = new SupportConversation({

      userMessage: message,
      intent: result.intent,
      response: result.response

    });

    await log.save();

    res.json(result);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};