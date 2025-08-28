const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const Cofounder = require("./models/Cofounder");

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use("/uploads", express.static("uploads")); 
app.use(express.static("public")); // serve index.html

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/cofoundersDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB error:", err));

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Routes
app.post("/add-cofounder", upload.single("picture"), async (req, res) => {
  try {
    const { name, role, email, bio } = req.body;
    const newCofounder = new Cofounder({
      name,
      role,
      email,
      bio,
      picture: req.file ? req.file.path : null
    });
    await newCofounder.save();
    res.json({ message: "Cofounder added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/cofounders", async (req, res) => {
  const cofounders = await Cofounder.find();
  res.json(cofounders);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
