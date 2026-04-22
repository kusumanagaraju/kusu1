const Joi = require('joi');

const createPlayerSchema = Joi.object({
  name: Joi.string().trim().max(50).required().messages({
    'string.empty': 'Player name cannot be empty',
    'string.max': 'Player name cannot exceed 50 characters',
    'any.required': 'Player name is required'
  }),
  age: Joi.number().min(10).max(60).required().messages({
    'number.base': 'Age must be a number',
    'number.min': 'Player must be at least 10 years old',
    'number.max': 'Player age cannot exceed 60',
    'any.required': 'Player age is required'
  }),
  totalScore: Joi.number().min(0).default(0).messages({
    'number.base': 'Total score must be a number',
    'number.min': 'Score cannot be negative'
  })
});

const updatePlayerSchema = Joi.object({
  name: Joi.string().trim().max(50).messages({
    'string.empty': 'Player name cannot be empty',
    'string.max': 'Player name cannot exceed 50 characters'
  }),
  age: Joi.number().min(10).max(60).messages({
    'number.base': 'Age must be a number',
    'number.min': 'Player must be at least 10 years old',
    'number.max': 'Player age cannot exceed 60'
  }),
  totalScore: Joi.number().min(0).messages({
    'number.base': 'Total score must be a number',
    'number.min': 'Score cannot be negative'
  })
}).min(1).messages({
  'object.min': 'At least one field (name, age, totalScore) must be provided for update'
});

module.exports = {
  createPlayerSchema,
  updatePlayerSchema
};
