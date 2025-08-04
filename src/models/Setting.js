import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
  },
  value: mongoose.Schema.Types.Mixed,
  description: String,
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

settingSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const Setting = mongoose.models.Setting || mongoose.model('Setting', settingSchema);

export default Setting; 