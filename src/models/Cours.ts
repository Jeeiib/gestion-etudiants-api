import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface CoursAttributes {
    id: number;
    code: string;
    name: string;
    description: string | null;
    credits: number;
    maxEtudiants: number;
    createdAt?: Date;
    updatedAt?: Date;
}

interface CoursCreationAttributes extends Optional<CoursAttributes, 'id' | 'description'> {}

class Cours extends Model<CoursAttributes, CoursCreationAttributes> implements CoursAttributes {
    public id!: number;
    public code!: string;
    public name!: string;
    public description!: string | null;
    public credits!: number;
    public maxEtudiants!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Cours.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        code: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        },
        name: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        credits: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            }
        },
        maxEtudiants: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'max_etudiants',
            validate: {
                min: 1
            }
        }
    },
    {
        sequelize,
        tableName: 'cours',
        modelName: 'Cours'
    }
);

export default Cours;
