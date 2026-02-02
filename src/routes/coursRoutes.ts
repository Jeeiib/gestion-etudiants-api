import { Router } from 'express';
import {
    getAllCours,
    getCoursById,
    createCours,
    updateCours,
    deleteCours
} from '../controllers/coursController';

const router = Router();

router.get('/', getAllCours);
router.get('/:id', getCoursById);
router.post('/', createCours);
router.put('/:id', updateCours);
router.delete('/:id', deleteCours);

export default router;
