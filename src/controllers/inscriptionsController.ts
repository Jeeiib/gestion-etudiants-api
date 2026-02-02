import { Request, Response } from 'express';
import { Inscription, Etudiant, Cours } from '../models';

export const getAllInscriptions = async (req: Request, res: Response) => {
    try {
        const { etudiantId } = req.query;

        const whereClause: any = {};
        if (etudiantId) {
            whereClause.etudiantId = etudiantId;
        }

        const inscriptions = await Inscription.findAll({
            where: whereClause,
            include: [
                { model: Etudiant, as: 'etudiant' },
                { model: Cours, as: 'cours' }
            ]
        });
        res.json(inscriptions);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getInscriptionById = async (req: Request, res: Response) => {
    try {
        const inscription = await Inscription.findByPk(req.params.id, {
            include: [
                { model: Etudiant, as: 'etudiant' },
                { model: Cours, as: 'cours' }
            ]
        });
        if (!inscription) {
            return res.status(404).json({ error: 'Inscription non trouvée' });
        }
        res.json(inscription);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const createInscription = async (req: Request, res: Response) => {
    try {
        const { dateInscription, note, etudiantId, coursId } = req.body;

        if (!dateInscription || !etudiantId || !coursId) {
            return res.status(400).json({ error: 'Champs obligatoires manquants' });
        }

        const etudiant = await Etudiant.findByPk(etudiantId);
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant non trouvé' });
        }

        const cours = await Cours.findByPk(coursId);
        if (!cours) {
            return res.status(404).json({ error: 'Cours non trouvé' });
        }

        const existingInscription = await Inscription.findOne({
            where: { etudiantId, coursId }
        });
        if (existingInscription) {
            return res.status(409).json({ error: 'Cet étudiant est déjà inscrit à ce cours' });
        }

        const inscriptionCount = await Inscription.count({ where: { coursId } });
        if (inscriptionCount >= cours.maxEtudiants) {
            return res.status(400).json({ error: 'Ce cours est complet' });
        }

        if (note !== undefined && note !== null && (note < 0 || note > 20)) {
            return res.status(400).json({ error: 'La note doit être entre 0 et 20' });
        }

        const inscription = await Inscription.create({
            dateInscription,
            note: note || null,
            etudiantId,
            coursId
        });

        const inscriptionWithRelations = await Inscription.findByPk(inscription.id, {
            include: [
                { model: Etudiant, as: 'etudiant' },
                { model: Cours, as: 'cours' }
            ]
        });

        res.status(201).json(inscriptionWithRelations);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const updateInscription = async (req: Request, res: Response) => {
    try {
        const inscription = await Inscription.findByPk(req.params.id);
        if (!inscription) {
            return res.status(404).json({ error: 'Inscription non trouvée' });
        }

        const { note, dateInscription } = req.body;

        if (note !== undefined && note !== null && (note < 0 || note > 20)) {
            return res.status(400).json({ error: 'La note doit être entre 0 et 20' });
        }

        await inscription.update({
            note: note !== undefined ? note : inscription.note,
            dateInscription: dateInscription || inscription.dateInscription
        });

        const inscriptionWithRelations = await Inscription.findByPk(inscription.id, {
            include: [
                { model: Etudiant, as: 'etudiant' },
                { model: Cours, as: 'cours' }
            ]
        });

        res.json(inscriptionWithRelations);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const deleteInscription = async (req: Request, res: Response) => {
    try {
        const inscription = await Inscription.findByPk(req.params.id);
        if (!inscription) {
            return res.status(404).json({ error: 'Inscription non trouvée' });
        }

        await inscription.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
