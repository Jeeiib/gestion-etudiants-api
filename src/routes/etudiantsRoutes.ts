import { Router } from 'express';
import {
    getAllEtudiants,
    getEtudiantById,
    createEtudiant,
    updateEtudiant,
    deleteEtudiant
} from '../controllers/etudiantsController';

const router = Router();

router.get('/', getAllEtudiants);
router.get('/:id', getEtudiantById);
router.post('/', createEtudiant);
router.put('/:id', updateEtudiant);
router.delete('/:id', deleteEtudiant);

export default router;
