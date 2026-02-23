import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from 'sequelize'
import { sequelize } from './conn'
import { CourseModel } from './course.db';

export class ReviewModel extends Model<InferAttributes<ReviewModel>, InferCreationAttributes<ReviewModel>> {
  declare id: CreationOptional<number>;
  declare user: string;
  declare c_id: number;
  declare text: string;
  declare rating: number;
}

ReviewModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: false,
      primaryKey: true
    },
    user: {
      type: DataTypes.STRING,
      allowNull: false
    },
    c_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    text: {
      type: DataTypes.STRING,
    },
    rating: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: { min: 1, max: 10}
    }
  },
  {
    sequelize,
    modelName: 'Review'
  }
);

//ReviewModel.belongsTo(CourseModel, { foreignKey: 'c_id', as: 'course' });
  