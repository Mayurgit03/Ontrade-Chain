// API endpoint for saving and loading workflows
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const WORKFLOWS_FILE = path.join(DATA_DIR, 'workflows.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize workflows file if it doesn't exist
if (!fs.existsSync(WORKFLOWS_FILE)) {
  fs.writeFileSync(WORKFLOWS_FILE, JSON.stringify({ workflows: [] }));
}

export default async function handler(req, res) {
  const { method } = req;

  try {
    if (method === 'GET') {
      // Load all workflows
      const data = fs.readFileSync(WORKFLOWS_FILE, 'utf8');
      const workflows = JSON.parse(data);
      return res.status(200).json(workflows);
    }

    if (method === 'POST') {
      // Save workflow
      const { id, name, nodes, edges } = req.body;
      
      const data = fs.readFileSync(WORKFLOWS_FILE, 'utf8');
      const workflowsData = JSON.parse(data);
      
      // Check if workflow exists
      const existingIndex = workflowsData.workflows.findIndex(w => w.id === id);
      
      const workflow = {
        id,
        name,
        nodes,
        edges,
        updatedAt: new Date().toISOString()
      };
      
      if (existingIndex >= 0) {
        // Update existing workflow
        workflowsData.workflows[existingIndex] = workflow;
      } else {
        // Add new workflow
        workflow.createdAt = new Date().toISOString();
        workflowsData.workflows.push(workflow);
      }
      
      fs.writeFileSync(WORKFLOWS_FILE, JSON.stringify(workflowsData, null, 2));
      
      return res.status(200).json({ success: true, workflow });
    }

    if (method === 'DELETE') {
      // Delete workflow
      const { id } = req.query;
      
      const data = fs.readFileSync(WORKFLOWS_FILE, 'utf8');
      const workflowsData = JSON.parse(data);
      
      workflowsData.workflows = workflowsData.workflows.filter(w => w.id !== id);
      
      fs.writeFileSync(WORKFLOWS_FILE, JSON.stringify(workflowsData, null, 2));
      
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
