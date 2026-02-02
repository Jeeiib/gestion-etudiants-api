import Etudiant from './Etudiant';
import Cours from './Cours';
import Inscription from './Inscription';

Etudiant.hasMany(Inscription, {
    foreignKey: 'etudiantId',
    as: 'inscriptions',
    onDelete: 'CASCADE'
});

Inscription.belongsTo(Etudiant, {
    foreignKey: 'etudiantId',
    as: 'etudiant'
});

Cours.hasMany(Inscription, {
    foreignKey: 'coursId',
    as: 'inscriptions',
    onDelete: 'CASCADE'
});

Inscription.belongsTo(Cours, {
    foreignKey: 'coursId',
    as: 'cours'
});

export { Etudiant, Cours, Inscription };
