import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database';
import etudiantsRoutes from './routes/etudiantsRoutes';
import coursRoutes from './routes/coursRoutes';
import inscriptionsRoutes from './routes/inscriptionsRoutes';

import './models';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/etudiants', etudiantsRoutes);
app.use('/api/cours', coursRoutes);
app.use('/api/inscriptions', inscriptionsRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'API Gestion Etudiants',
        endpoints: {
            etudiants: '/api/etudiants',
            cours: '/api/cours',
            inscriptions: '/api/inscriptions'
        }
    });
});

const start = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connexion à la base de données établie.');

        await sequelize.sync();
        console.log('Modèles synchronisés.');

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Erreur de connexion à la base de données:', error);
        process.exit(1);
    }
};

start();
