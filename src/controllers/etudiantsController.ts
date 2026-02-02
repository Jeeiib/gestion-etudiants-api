import { Request, Response } from 'express';
import { Etudiant, Inscription } from '../models';

export const getAllEtudiants = async (req: Request, res: Response) => {
    try {
        const etudiants = await Etudiant.findAll({
            include: [{ model: Inscription, as: 'inscriptions' }]
        });
        res.json(etudiants);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getEtudiantById = async (req: Request, res: Response) => {
    try {
        const etudiant = await Etudiant.findByPk(req.params.id, {
            include: [{ model: Inscription, as: 'inscriptions' }]
        });
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant non trouvé' });
        }
        res.json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const createEtudiant = async (req: Request, res: Response) => {
    try {
        const { firstName, lastName, email, dateOfBirth, etudiantNumber } = req.body;

        if (!firstName || !lastName || !email || !etudiantNumber) {
            return res.status(400).json({ error: 'Champs obligatoires manquants' });
        }

        const existingEmail = await Etudiant.findOne({ where: { email } });
        if (existingEmail) {
            return res.status(409).json({ error: 'Cet email est déjà utilisé' });
        }

        const existingNumber = await Etudiant.findOne({ where: { etudiantNumber } });
        if (existingNumber) {
            return res.status(409).json({ error: 'Ce numéro étudiant est déjà utilisé' });
        }

        const etudiant = await Etudiant.create({
            firstName,
            lastName,
            email,
            dateOfBirth: dateOfBirth || null,
            etudiantNumber
        });

        res.status(201).json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const updateEtudiant = async (req: Request, res: Response) => {
    try {
        const etudiant = await Etudiant.findByPk(req.params.id);
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant non trouvé' });
        }

        const { firstName, lastName, email, dateOfBirth, etudiantNumber } = req.body;

        if (email && email !== etudiant.email) {
            const existingEmail = await Etudiant.findOne({ where: { email } });
            if (existingEmail) {
                return res.status(409).json({ error: 'Cet email est déjà utilisé' });
            }
        }

        if (etudiantNumber && etudiantNumber !== etudiant.etudiantNumber) {
            const existingNumber = await Etudiant.findOne({ where: { etudiantNumber } });
            if (existingNumber) {
                return res.status(409).json({ error: 'Ce numéro étudiant est déjà utilisé' });
            }
        }

        await etudiant.update({
            firstName: firstName || etudiant.firstName,
            lastName: lastName || etudiant.lastName,
            email: email || etudiant.email,
            dateOfBirth: dateOfBirth !== undefined ? dateOfBirth : etudiant.dateOfBirth,
            etudiantNumber: etudiantNumber || etudiant.etudiantNumber
        });

        res.json(etudiant);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const deleteEtudiant = async (req: Request, res: Response) => {
    try {
        const etudiant = await Etudiant.findByPk(req.params.id);
        if (!etudiant) {
            return res.status(404).json({ error: 'Etudiant non trouvé' });
        }

        await etudiant.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
