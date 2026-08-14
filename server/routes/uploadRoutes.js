const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const File = require("../models/File");

const router = express.Router();

router.post("/", (req, res) => {
  upload.single("file")(req, res, async (error) => {
    try {
      // Multer validation errors
      if (error) {
        if (error.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "File size must be less than 5 MB.",
          });
        }

        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      // No file
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file uploaded.",
        });
      }

      // File URL
      const fileUrl = `/uploads/${req.file.filename}`;

      // Save metadata in MongoDB
      const newFile = await File.create({
        originalName: req.file.originalname,
        fileName: req.file.filename,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
        fileUrl: fileUrl,
      });

      return res.status(201).json({
        success: true,
        message: "File uploaded and saved successfully.",
        file: {
          id: newFile._id,
          originalName: newFile.originalName,
          fileName: newFile.fileName,
          fileType: newFile.fileType,
          fileSize: newFile.fileSize,
          fileUrl: newFile.fileUrl,
        },
      });
    } catch (error) {
      console.error("Upload error:", error);

      return res.status(500).json({
        success: false,
        message: "Something went wrong while uploading the file.",
      });
    }
  });
});

module.exports = router;