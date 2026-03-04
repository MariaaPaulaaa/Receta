const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const routes = require("./routes/routes");

const app = express();

app.use(cors({
  origin: [
    'http://tu-bucket.s3-website-us-east-1.amazonaws.com',
    'http://localhost:4200',
    'http://3.235.85.40',
    'http://3.235.85.40:3000'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

const path = require('path');
app.use(express.static(path.join(__dirname, 'public', 'browser')));

app.use("/api", routes);

// Catch-all route to serve the Angular index.html for unknown paths (for Angular routing to work)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'browser', 'index.html'));
});


const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error (Server will continue without DB):", err.message);
  }

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
