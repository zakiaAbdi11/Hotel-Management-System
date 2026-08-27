import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    required: false
  }
}, { timestamps: true }
);

const Room = mongoose.model('Room', roomSchema);
export default Room;