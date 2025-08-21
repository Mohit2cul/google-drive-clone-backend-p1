const express = require("express");
const router = express.Router();
const upload = require("../config/multer.config");
const File = require("../models/files.models");
const auth = require("../middlewares/auth");

router.get("/home", auth, async (req, res) => {
  const userFiles = await File.find({
    user: req.user._id,
  })

  res.render("home",{
    files: userFiles
  });
});

router.post("/upload", auth, upload.single("file"), async (req, res) => {
  const newFile = await File.create({
    path: req.file.path,
    originalName: req.file.originalname,
    user: req.user._id,
  });
  res.json(newFile);
});

module.exports = router;
