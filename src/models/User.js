import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  telegramId: {
    type: Number,
    required: true,
    unique: true,
  },
  username: String,
  firstName: String,
  lastName: String,
  phoneNumber: String,
  isActive: {
    type: Boolean,
    default: true,
  },
  subscription: {
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Plan',
    },
    startDate: Date,
    endDate: Date,
    isActive: {
      type: Boolean,
      default: false,
    },
    trafficUsed: {
      type: Number,
      default: 0,
    },
    trafficLimit: Number,
  },
  vpnAccount: {
    username: String,
    password: String,
    serverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Server',
    },
    configs: {
      openvpn: String,
      v2ray: String,
      clash: String,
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

userSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User; 