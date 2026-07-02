const mongoose = require("mongoose")
const User = require("../models/User")

const GRADES = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"];

const noteSchema = mongoose.Schema(
    {
        title: { type: String, required: [true, "Course title is required"], trim: true, maxlength: 120 }, // course title
        content: { type: String, maxlength: 5000 }, // review text
        course: { type: String, required: true, trim: true }, // course code
        grade: { type: String, required: true, enum: GRADES },
        stars: { type: Number, required: true, min: 1, max: 5 },
        author: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // owner; never exposed (anonymous)
        // one entry per user
        likedBy: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], default: [] },
        dislikedBy: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], default: [] },
        isPublic: { type: Boolean, default: true }
    },
    {
        timestamps: true,
        toJSON: {virtuals: true}

    }
)

noteSchema.virtual("likeCount").get(function () {
  return this.likedBy.length;
});

noteSchema.virtual("dislikeCount").get(function () {
  return this.dislikedBy.length;
});

noteSchema.methods.getContentSummary = function () {
  if (!this.content) return "";
  return this.content.slice(0, 100) + "...";
};

noteSchema.statics.findByAuthor = function(authorId)
{
    return this.find({author: authorId});
}

module.exports = mongoose.model('Note', noteSchema)
module.exports.GRADES = GRADES;