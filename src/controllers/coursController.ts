import { Request, Response } from 'express';
import { Cours, Inscription } from '../models';
import { Op } from 'sequelize';
import sequelize from '../config/database';

export const getAllCours = async (req: Request, res: Response) => {
    try {
        const { available } = req.query;

        let cours = await Cours.findAll({
            include: [{ model: Inscription, as: 'inscriptions' }]
        });

        if (available === 'true') {
            cours = cours.filter(c => {
                const inscriptions = (c as any).inscriptions || [];
                return inscriptions.length < c.maxEtudiants;
            });
        }

        res.json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const getCoursById = async (req: Request, res: Response) => {
    try {
        const cours = await Cours.findByPk(req.params.id, {
            include: [{ model: Inscription, as: 'inscriptions' }]
        });
        if (!cours) {
            return res.status(404).json({ error: 'Cours non trouvé' });
        }
        res.json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const createCours = async (req: Request, res: Response) => {
    try {
        const { code, name, description, credits, maxEtudiants } = req.body;

        if (!code || !name || !credits || !maxEtudiants) {
            return res.status(400).json({ error: 'Champs obligatoires manquants' });
        }

        if (credits < 1) {
            return res.status(400).json({ error: 'Le nombre de crédits doit être supérieur à 0' });
        }

        if (maxEtudiants < 1) {
            return res.status(400).json({ error: 'Le nombre maximum d\'étudiants doit être supérieur à 0' });
        }

        const existingCode = await Cours.findOne({ where: { code } });
        if (existingCode) {
            return res.status(409).json({ error: 'Ce code de cours existe déjà' });
        }

        const cours = await Cours.create({
            code,
            name,
            description: description || null,
            credits,
            maxEtudiants
        });

        res.status(201).json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const updateCours = async (req: Request, res: Response) => {
    try {
        const cours = await Cours.findByPk(req.params.id);
        if (!cours) {
            return res.status(404).json({ error: 'Cours non trouvé' });
        }

        const { code, name, description, credits, maxEtudiants } = req.body;

        if (code && code !== cours.code) {
            const existingCode = await Cours.findOne({ where: { code } });
            if (existingCode) {
                return res.status(409).json({ error: 'Ce code de cours existe déjà' });
            }
        }

        if (credits !== undefined && credits < 1) {
            return res.status(400).json({ error: 'Le nombre de crédits doit être supérieur à 0' });
        }

        if (maxEtudiants !== undefined) {
            const inscriptionCount = await Inscription.count({ where: { coursId: cours.id } });
            if (maxEtudiants < inscriptionCount) {
                return res.status(400).json({
                    error: `Impossible de réduire la capacité en dessous du nombre d'inscrits (${inscriptionCount})`
                });
            }
        }

        await cours.update({
            code: code || cours.code,
            name: name || cours.name,
            description: description !== undefined ? description : cours.description,
            credits: credits || cours.credits,
            maxEtudiants: maxEtudiants || cours.maxEtudiants
        });

        res.json(cours);
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

export const deleteCours = async (req: Request, res: Response) => {
    try {
        const cours = await Cours.findByPk(req.params.id);
        if (!cours) {
            return res.status(404).json({ error: 'Cours non trouvé' });
        }

        await cours.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
