import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface EtudiantAttributes {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    dateOfBirth: Date | null;
    etudiantNumber: string;
    createdAt?: Date;
    updatedAt?: Date;
}

interface EtudiantCreationAttributes extends Optional<EtudiantAttributes, 'id' | 'dateOfBirth'> {}

class Etudiant extends Model<EtudiantAttributes, EtudiantCreationAttributes> implements EtudiantAttributes {
    public id!: number;
    public firstName!: string;
    public lastName!: string;
    public email!: string;
    public dateOfBirth!: Date | null;
    public etudiantNumber!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Etudiant.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        firstName: {
            type: DataTypes.STRING(100),
            allowNull: false,
            field: 'first_name'
        },
        lastName: {
            type: DataTypes.STRING(100),
            allowNull: false,
            field: 'last_name'
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        dateOfBirth: {
            type: DataTypes.DATEONLY,
            allowNull: true,
            field: 'date_of_birth'
        },
        etudiantNumber: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true,
            field: 'etudiant_number'
        }
    },
    {
        sequelize,
        tableName: 'etudiants',
        modelName: 'Etudiant'
    }
);

export default Etudiant;
