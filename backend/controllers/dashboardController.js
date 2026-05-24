const Dashboard = require('../models/Dashboard');

// USR-DBD01: Create Dashboard
const createDashboard = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newDashboard = new Dashboard({
      title,
      description,
      owner: req.user.id
    });
    const dashboard = await newDashboard.save();
    res.json(dashboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-DBD02: Manage Dashboard (Get All)
const getDashboards = async (req, res) => {
  try {
    const dashboards = await Dashboard.find({
      $or: [{ owner: req.user.id }, { sharedWith: req.user.id }]
    }).populate('owner', 'name email');
    res.json(dashboards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-DBD02: Update Dashboard
const updateDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });
    if (dashboard.owner.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    const updatedDashboard = await Dashboard.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(updatedDashboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-DBD02: Delete Dashboard
const deleteDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });
    if (dashboard.owner.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await dashboard.deleteOne();
    res.json({ message: 'Dashboard removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-DBD03: Integrate Data
const addDataSource = async (req, res) => {
  try {
    const { name, type, connectionString } = req.body;
    const dashboard = await Dashboard.findById(req.params.id);
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });
    
    dashboard.dataSources.push({ name, type, connectionString });
    await dashboard.save();
    res.json(dashboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-ALRT01: Set up Alerts
const setupAlert = async (req, res) => {
  try {
    const { condition, threshold } = req.body;
    const dashboard = await Dashboard.findById(req.params.id);
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });

    dashboard.alerts.push({ condition, threshold });
    await dashboard.save();
    res.json(dashboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// USR-DBD05: Share Dashboard
const shareDashboard = async (req, res) => {
  try {
    const { userId } = req.body;
    const dashboard = await Dashboard.findById(req.params.id);
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });
    if (dashboard.owner.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    if (!dashboard.sharedWith.includes(userId)) {
      dashboard.sharedWith.push(userId);
      await dashboard.save();
    }
    res.json(dashboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = {
  createDashboard,
  getDashboards,
  updateDashboard,
  deleteDashboard,
  addDataSource,
  setupAlert,
  shareDashboard
};
