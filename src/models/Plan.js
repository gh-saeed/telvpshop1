import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  duration: {
    type: Number, // in days
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  trafficLimit: {
    type: Number, // in GB
    required: true,
  },
  features: [String],
  isActive: {
    type: Boolean,
    default: true,
  },
  sortOrder: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

planSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const Plan = mongoose.models.Plan || mongoose.model('Plan', planSchema);

export default Plan; 