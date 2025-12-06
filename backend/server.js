const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const WORKFLOWS_FILE = path.join(DATA_DIR, 'workflows.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const STRATEGIES_FILE = path.join(DATA_DIR, 'strategies.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(WORKFLOWS_FILE)) {
  fs.writeFileSync(WORKFLOWS_FILE, JSON.stringify({ workflows: [] }));
}
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify({ users: [] }));
}
if (!fs.existsSync(STRATEGIES_FILE)) {
  fs.writeFileSync(STRATEGIES_FILE, JSON.stringify({ strategies: [] }));
}

app.post('/api/workflows/save', (req, res) => {
  try {
    const { id, name, nodes, edges, walletAddress } = req.body;
    const data = JSON.parse(fs.readFileSync(WORKFLOWS_FILE, 'utf8'));
    const existingIndex = data.workflows.findIndex(w => w.id === id);
    
    const workflow = {
      id, name, nodes, edges, walletAddress,
      updatedAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      data.workflows[existingIndex] = workflow;
    } else {
      workflow.createdAt = new Date().toISOString();
      data.workflows.push(workflow);
    }
    
    fs.writeFileSync(WORKFLOWS_FILE, JSON.stringify(data, null, 2));
    updateUserData(walletAddress);
    res.json({ success: true, workflow });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/workflows', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(WORKFLOWS_FILE, 'utf8'));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/marketplace/strategies', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(STRATEGIES_FILE, 'utf8'));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/marketplace/publish', (req, res) => {
  try {
    const { title, description, price, category, tags, workflowJson, walletAddress, authorName } = req.body;
    const data = JSON.parse(fs.readFileSync(STRATEGIES_FILE, 'utf8'));
    
    const strategy = {
      id: Date.now().toString(),
      title, description,
      price: parseFloat(price),
      category,
      tags: tags.split(',').map(t => t.trim()),
      workflow: JSON.parse(workflowJson),
      author: walletAddress,
      authorName,
      rating: 0, downloads: 0, winRate: 0, profit: 0,
      createdAt: new Date().toISOString()
    };
    
    data.strategies.push(strategy);
    fs.writeFileSync(STRATEGIES_FILE, JSON.stringify(data, null, 2));
    res.json({ success: true, strategy });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function updateUserData(walletAddress) {
  if (!walletAddress) return;
  const data = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  const existingIndex = data.users.findIndex(u => u.walletAddress === walletAddress);
  
  if (existingIndex >= 0) {
    data.users[existingIndex].lastActive = new Date().toISOString();
    data.users[existingIndex].workflowCount = (data.users[existingIndex].workflowCount || 0) + 1;
  } else {
    data.users.push({
      walletAddress,
      workflowCount: 1,
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString()
    });
  }
  
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
}

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
