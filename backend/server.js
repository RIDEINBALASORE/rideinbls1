const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 5000;

// Allow only your React app domain
const corsOptions = {
  origin: "https://rideinbls.com", // frontend domain
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Route to fetch users from external API using Axios
app.get("/users", async (req, res) => {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    const users = response.data; // Axios stores the response JSON in data
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching users" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});