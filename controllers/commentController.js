const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      postId: req.body.postId,
      userId: req.user.id,
      comment: req.body.comment
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getComments = async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId })
    .populate("userId", "username email");
  res.json(comments);
};
