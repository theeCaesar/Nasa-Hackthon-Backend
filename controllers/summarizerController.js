const Publication = require("../models/publicationModel");
const { summarise } = require("../utils/ai");
const { fetchArticleText } = require("../utils/scrape");
const AppError = require("../utils/appError");

/**
 * Summarise a publication by its MongoDB ID.  If a summary is already
 * stored on the document it will be returned immediately.  If
 * `force` is true the summary will be regenerated regardless.
 */
exports.summarisePublication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { style = "expert", force = "false" } = req.query;
    const pub = await Publication.findById(id);
    if (!pub)
      return next(new AppError("No publication found with that ID", 404));
    const asExpert = style !== "student";
    // If summary exists and not forced
    if (pub.summary && force !== "true") {
      return res.json({ title: pub.title, summary: pub.summary, style });
    }
    // Fetch article text (may be empty)
    const body = await fetchArticleText(pub.link);
    const summary = await summarise(pub.title, body, asExpert);
    pub.summary = summary;
    await pub.save();
    res.json({ title: pub.title, summary, style });
  } catch (err) {
    next(err);
  }
};

/**
 * Summarise arbitrary text sent in the request body.  The request
 * expects a JSON payload with `title`, `text` and optional
 * `style`.  This endpoint does not persist anything to the database.
 */
exports.summariseText = async (req, res, next) => {
  try {
    const { title, text = "", style = "expert" } = req.body;
    if (!title) return next(new AppError("Missing title in request body", 400));
    const asExpert = style !== "student";
    const summary = await summarise(title, text, asExpert);
    res.json({ title, summary, style });
  } catch (err) {
    next(err);
  }
};
