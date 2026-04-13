const mongoose = require('mongoose');

async function ConnectToDb() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
    });
    console.log('Connected to Database Successfully');
  } catch (error) {
    console.error('Could not connect to Database:', error.message);
  }
}

module.exports = ConnectToDb;
