require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pandamart';

async function seedAdmin() {
  await mongoose.connect(MONGODB_URI);
  const existing = await User.findOne({ email: 'admin@panda.com' });
  if (existing) {
    console.log('Admin already exists:', existing.email);
    process.exit(0);
  }
  const user = new User({
    name: 'Admin',
    email: 'admin@panda.com',
    password: 'Admin123!', // will be hashed by pre-save hook
    role: 'admin'
  });
  await user.save();
  console.log('Admin created: admin@panda.com with password Admin123!');
  process.exit(0);
}

seedAdmin().catch(err => { console.error(err); process.exit(1); });
