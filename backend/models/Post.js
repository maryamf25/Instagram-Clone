const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true
    },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    default: ''
  },
  caption: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: 'no content'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  comments: [commentSchema] ,
  likes:[{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
          }]
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
