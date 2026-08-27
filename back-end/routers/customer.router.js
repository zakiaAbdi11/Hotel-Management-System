import express from 'express';
import { 
  createCustomer, 
  getAllCustomers, 
  getCustomers, 
  updateCustomer, 
  deleteCustomer 
} from '../controllers/Customer.controller.js';

const router = express.Router();

router.post('/', createCustomer);
router.get('/', getAllCustomers);
router.get('/:id', getCustomers);
router.put('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;