const Note = require("../models/Note")

function canModify(note, user) {
  return note.author.equals(user.id) || user.role === "instructor";
}

// Client-facing shape: derived vote counts + caller's own vote, voter lists stripped (anonymity).
function shape(note, userId) {
  const obj = note.toObject({ virtuals: true });
  const liked = userId && note.likedBy.some((id) => id.equals(userId));
  const disliked = userId && note.dislikedBy.some((id) => id.equals(userId));
  obj.myVote = liked ? 1 : disliked ? -1 : 0;
  delete obj.likedBy;
  delete obj.dislikedBy;
  return obj;
}

const ALLOWED_UPDATES = ["title", "course", "content", "grade", "stars"];

const createNote = async(req, res, next) => {
  try {
    const note = await Note.create({
      title: req.body.title,
      content: req.body.content,
      course: req.body.course,
      grade: req.body.grade,
      stars: req.body.stars,
      author: req.user.id
    });
    res.status(201).json({ data: shape(note, req.user.id) });
  } catch(err){
    next(err)
  }
}

const getNotes = async (req, res, next) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;
  const filter = req.user ? {} : { isPublic: true };

  try {
    const notes = await Note.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("title course createdAt author content grade stars likedBy dislikedBy");

    const total = await Note.countDocuments(filter);

    res.json({
      data: notes.map((n) => shape(n, req.user?.id)),
      count: notes.length,
      total,
      page,
      limit,
    });
  } catch (err) {
    next(err);
  }
};

const getOneNote = async(req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ error: { message: "Note not found" } });

    if (!note.isPublic && !req.user)
      return res.status(401).json({ error: { message: "Not authenticated" } });

    res.json({
      data: shape(note, req.user?.id)
    });
  } catch (err) {
    next(err);
  }
};

const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: { message: "Not found" } });
    if (!canModify(note, req.user)) return res.status(403).json({ error: { message: "Forbidden" } });

    // allow-listed fields only (prevents vote/author tampering)
    const updates = {};
    for (const key of ALLOWED_UPDATES) {
      if (key in req.body) updates[key] = req.body[key];
    }

    const saved = await Note.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({ data: shape(saved, req.user.id) });
  } catch (err) { next(err); }
};

// value 1=like, -1=dislike; re-sending the same value toggles it off.
const voteNote = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const value = Number(req.body.value);

    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: { message: "Review not found" } });

    const wasLiked = note.likedBy.some((id) => id.equals(userId));
    const wasDisliked = note.dislikedBy.some((id) => id.equals(userId));

    note.likedBy = note.likedBy.filter((id) => !id.equals(userId));
    note.dislikedBy = note.dislikedBy.filter((id) => !id.equals(userId));

    if (value === 1 && !wasLiked) note.likedBy.push(userId);
    if (value === -1 && !wasDisliked) note.dislikedBy.push(userId);

    await note.save();

    res.json({ data: shape(note, userId) });
  } catch (err) {
    next(err);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ error: { message: "Not found" }});
    if (!canModify(note, req.user)) return res.status(403).json({ error: { message: "Forbidden" } });

    await note.deleteOne();

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};



module.exports = {
getNotes,
createNote,
updateNote,
deleteNote,
getOneNote,
voteNote,
}


