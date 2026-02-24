const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const shortid = require("shortid");
const Url = require("./models/Url");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/cuturl")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Create short URL
app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = shortid.generate();

  const newUrl = new Url({ originalUrl, shortCode });
  await newUrl.save();

  res.json({ shortUrl: `http://localhost:5000/${shortCode}` });
});

// Redirect + click count
app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (url) {
    url.clicks++;
    await url.save();
    res.redirect(url.originalUrl);
  } else {
    res.send("Link not found");
  }
});

app.listen(5000, () => console.log("CutURL running on port 5000"));