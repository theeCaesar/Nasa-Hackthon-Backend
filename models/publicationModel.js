const mongoose = require('mongoose');

// Schema definition for a single bioscience publication.  The only
// required fields in the provided CSV are `title` and `link` but we
// extend this model to store useful metadata such as a summary,
// publication year and the OpenAI embedding.  Embedding vectors
// accelerate similarity search within the semantic search feature.
const publicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A publication must have a title'],
      trim: true,
    },
    link: {
      type: String,
      required: [true, 'A publication must have a link'],
      trim: true,
    },
    year: Number,
    summary: String,
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      default: null,
    },
    embedding: {
      type: [Number],
      default: undefined,
      index: false,
    },
  },
  {
    timestamps: true,
  },
);

const Publication = mongoose.model('Publication', publicationSchema);
module.exports = Publication;