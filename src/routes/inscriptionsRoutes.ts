import { Router } from 'express';
import {
    getAllInscriptions,
    getInscriptionById,
    createInscription,
    updateInscription,
    deleteInscription
} from '../controllers/inscriptionsController';

const router = Router();

router.get('/', getAllInscriptions);
router.get('/:id', getInscriptionById);
router.post('/', createInscription);
router.put('/:id', updateInscription);
router.delete('/:id', deleteInscription);

export default router;
