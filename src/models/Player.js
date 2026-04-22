const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Player name is required'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    age: {
      type: Number,
      required: [true, 'Player age is required'],
      min: [10, 'Player must be at least 10 years old'],
      max: [60, 'Player age cannot exceed 60']
    },
    totalScore: {
      type: Number,
      default: 0,
      min: [0, 'Score cannot be negative']
    }
  },
  {
    timestamps: true
  }
);

const Player = mongoose.model('Player', playerSchema);

module.exports = Player;
