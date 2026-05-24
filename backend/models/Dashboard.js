const mongoose = require('mongoose');

const DashboardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  widgets: [{
    type: { type: String }, // e.g., 'chart', 'table', 'stat'
    title: { type: String },
    dataSource: { type: String },
    config: { type: mongoose.Schema.Types.Mixed }
  }],
  dataSources: [{
    name: { type: String },
    type: { type: String },
    connectionString: { type: String }
  }],
  alerts: [{
    condition: { type: String },
    threshold: { type: Number },
    isActive: { type: Boolean, default: true }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Dashboard', DashboardSchema);
