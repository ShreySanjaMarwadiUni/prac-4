const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

// Route 1: Direct message
app.get("/", (req, res) => {
  res.send("Hello from Express server!");
});

// Route 2: Manual JSON response
app.get("/api/direct", (req, res) => {
  res.json({
    status: "success",
    message: "This is manual JSON data",
    data: {
      name: "John Doe",
      role: "Developer"
    }
  });
});

// Route 3: Get JSON from online API and send back
app.get("/api/online", async (req, res) => {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

