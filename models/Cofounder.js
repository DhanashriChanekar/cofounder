const mongoose = require("mongoose");

const cofounderSchema = new mongoose.Schema({
  name: String,
  role: String,
  email: String,
  bio: String,
  picture: String
});

module.exports = mongoose.model("Cofounder", cofounderSchema);
