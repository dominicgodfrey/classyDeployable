const { body, param } = require('express-validator');
const { GRADES } = require("../models/Note");

const createNoteRules = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Course title is required")
    .isLength({ max: 120 })
    .withMessage("Course title cannot exceed 120 characters"),

  body("course")
    .trim()
    .notEmpty()
    .withMessage("Course code is required")
    .isLength({ max: 120 })
    .withMessage("Course code cannot exceed 120 characters"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Review is required")
    .isLength({ max: 5000 })
    .withMessage("Review cannot exceed 5000 characters"),

  body("grade")
    .trim()
    .notEmpty()
    .withMessage("Grade is required")
    .isIn(GRADES)
    .withMessage("Grade must be a valid letter grade"),

  body("stars")
    .notEmpty()
    .withMessage("Stars are required")
    .isInt({ min: 1, max: 5 })
    .withMessage("Stars must be a whole number from 1 to 5"),
];

const noteIdRules = [
    param('id').isMongoId().withMessage("Invalid note ID"),
];


const updateNoteRules = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Course title cannot be empty")
    .isLength({ max: 120 })
    .withMessage("Course title cannot exceed 120 characters"),

  body("course")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Course code cannot be empty")
    .isLength({ max: 120 })
    .withMessage("Course code cannot exceed 120 characters"),

  body("content")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Review cannot be empty")
    .isLength({ max: 5000 })
    .withMessage("Review cannot exceed 5000 characters"),

  body("grade")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Grade cannot be empty")
    .isIn(GRADES)
    .withMessage("Grade must be a valid letter grade"),

  body("stars")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Stars must be a whole number from 1 to 5"),
];

const voteRules = [
  body("value")
    .exists()
    .withMessage("Vote value is required")
    .bail()
    .custom((v) => Number(v) === 1 || Number(v) === -1)
    .withMessage("Vote value must be 1 (like) or -1 (dislike)"),
];


module.exports = {
    createNoteRules,
    noteIdRules,
    updateNoteRules,
    voteRules,
}