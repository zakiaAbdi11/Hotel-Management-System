import express from 'express';
import { 
  getAllRoom, 
  getRoomById, 
  createRoom, 
  updateRoom, 
  deleteRoom 
} from '../controllers/Room.controller.js';

const router = express.Router();

router.get('/', getAllRoom);
router.get('/:id', getRoomById);
router.post('/', createRoom);
router.put('/:id', updateRoom);
router.delete('/:id', deleteRoom);

export default router;