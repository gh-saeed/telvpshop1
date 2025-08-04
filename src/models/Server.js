import mongoose from 'mongoose';

const serverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  ip: {
    type: String,
    required: true,
  },
  region: {
    type: String,
    required: true,
  },
  protocols: [{
    type: String,
    enum: ['openvpn', 'v2ray', 'clash'],
  }],
  capacity: {
    type: Number, // max users
    required: true,
  },
  currentUsers: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  config: {
    openvpn: {
      port: Number,
      protocol: String,
      config: String,
    },
    v2ray: {
      port: Number,
      uuid: String,
      config: String,
    },
    clash: {
      port: Number,
      config: String,
    },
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

serverSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const Server = mongoose.models.Server || mongoose.model('Server', serverSchema);

export default Server; 