import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface InscriptionAttributes {
    id: number;
    dateInscription: Date;
    note: number | null;
    etudiantId: number;
    coursId: number;
    createdAt?: Date;
    updatedAt?: Date;
}

interface InscriptionCreationAttributes extends Optional<InscriptionAttributes, 'id' | 'note'> {}

class Inscription extends Model<InscriptionAttributes, InscriptionCreationAttributes> implements InscriptionAttributes {
    public id!: number;
    public dateInscription!: Date;
    public note!: number | null;
    public etudiantId!: number;
    public coursId!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Inscription.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        dateInscription: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            field: 'date_inscription'
        },
        note: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: true,
            validate: {
                min: 0,
                max: 20
            }
        },
        etudiantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'etudiant_id',
            references: {
                model: 'etudiants',
                key: 'id'
            }
        },
        coursId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'cours_id',
            references: {
                model: 'cours',
                key: 'id'
            }
        }
    },
    {
        sequelize,
        tableName: 'inscriptions',
        modelName: 'Inscription',
        indexes: [
            {
                unique: true,
                fields: ['etudiant_id', 'cours_id']
            }
        ]
    }
);

export default Inscription;
