const Player = require('../models/Player');
const catchAsync = require('../utils/catchAsync');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * @desc    Create a new player
 * @route   POST /api/players
 * @access  Public
 */
const createPlayer = catchAsync(async (req, res) => {
  const player = await Player.create(req.body);
  return successResponse(res, 201, 'Player created successfully', player);
});

/**
 * @desc    Get all players (with pagination and sorting)
 * @route   GET /api/players
 * @access  Public
 */
const getPlayers = catchAsync(async (req, res) => {
  // Pagination
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Sorting (default: descending by totalScore)
  const sortBy = req.query.sortBy || '-totalScore';

  const players = await Player.find()
    .sort(sortBy)
    .skip(skip)
    .limit(limit);

  const total = await Player.countDocuments();

  return successResponse(res, 200, 'Players retrieved successfully', {
    players,
    pagination: {
      total,
      page,
      pages: Math.ceil(total / limit),
      limit
    }
  });
});

/**
 * @desc    Get a single player by ID
 * @route   GET /api/players/:id
 * @access  Public
 */
const getPlayerById = catchAsync(async (req, res) => {
  const player = await Player.findById(req.params.id);

  if (!player) {
    return errorResponse(res, 404, 'Player not found');
  }

  return successResponse(res, 200, 'Player retrieved successfully', player);
});

/**
 * @desc    Update a player
 * @route   PUT /api/players/:id
 * @access  Public
 */
const updatePlayer = catchAsync(async (req, res) => {
  const player = await Player.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!player) {
    return errorResponse(res, 404, 'Player not found');
  }

  return successResponse(res, 200, 'Player updated successfully', player);
});

/**
 * @desc    Delete a player
 * @route   DELETE /api/players/:id
 * @access  Public
 */
const deletePlayer = catchAsync(async (req, res) => {
  const player = await Player.findByIdAndDelete(req.params.id);

  if (!player) {
    return errorResponse(res, 404, 'Player not found');
  }

  return successResponse(res, 200, 'Player deleted successfully');
});

/**
 * @desc    Get player statistics (total players, total score, avg score)
 * @route   GET /api/players/stats/all
 * @access  Public
 */
const getPlayerStats = catchAsync(async (req, res) => {
  const stats = await Player.aggregate([
    {
      $group: {
        _id: null,
        totalPlayers: { $sum: 1 },
        totalCombinedScore: { $sum: '$totalScore' },
        averageScore: { $avg: '$totalScore' }
      }
    }
  ]);

  if (!stats || stats.length === 0) {
    return successResponse(res, 200, 'No players found to calculate stats', {
      totalPlayers: 0,
      totalCombinedScore: 0,
      averageScore: 0
    });
  }

  // Remove the _id field from the response
  const { _id, ...statsData } = stats[0];

  return successResponse(res, 200, 'Player statistics retrieved successfully', statsData);
});

module.exports = {
  createPlayer,
  getPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer,
  getPlayerStats
};
