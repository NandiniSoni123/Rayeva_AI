const Activity = require("../models/Activity");

exports.getActivities = async (req, res) => {

  try {

    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(activities);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};