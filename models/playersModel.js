const mongoose = require('mongoose') 

const playerSchema = new mongoose.Schema({
  teamName: {
    type: String,
    required: true
  },
  playerName: {
    type: String,
    required: true
  },
  playerAge: {
    type: Number,
    required: true
  },
  playerCountry: {
    type: String,
    required: true
  },
  playerNumber: {
    type: Number,
    unique: true,
    required: true
  },
  playerPosition: {
    type: String,
    required: true,
    enum: [
      "Goalkeeper",
      "Left-Back",
      "Center-Back",
      "Right-Back",
      "Defensive-Midfielder",
      "Attacking-Midfielder",
      "Left-Winger",
      "Center-Forward",
      "Right-Winger",
      "Left-Midfielder",
      "Left-Forward"
    ]
  },
  starting: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const playerModel = mongoose.model('AnizoomyFc', playerSchema);
module.exports = playerModel
