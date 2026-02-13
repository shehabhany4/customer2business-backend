const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Path to data file
const dataPath = path.join(__dirname, 'data.json');

// Initialize data file if doesn't exist
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, JSON.stringify({
    users: [],
    projects: [],
    proposals: []
  }));
}

// Helper function to read data
const readData = () => {
  const data = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(data);
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// Get all data
app.get('/api/data/:key', (req, res) => {
  const { key } = req.params;
  const data = readData();
  res.json(data[key] || []);
});

// Update data
app.post('/api/data/:key', (req, res) => {
  const { key } = req.params;
  const data = readData();
  data[key] = req.body;
  writeData(data);
  res.json({ success: true, data: data[key] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});