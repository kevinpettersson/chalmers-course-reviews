import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from 'sequelize'
import { sequelize } from './conn'
import { ReviewModel } from './review.db';

export class CourseModel extends Model<InferAttributes<CourseModel>, InferCreationAttributes<CourseModel>> {
  declare id: CreationOptional<number>;
  declare courseCode  : string;
  declare courseName  : string;
  declare program     : string;
  declare passRate    : number;
  declare averageGrade: number;

  // not db columns
  declare reviews?     : ReviewModel[]; // optional, will we loaded by assosication
  declare avgRating?   : number;        // optional, will be computed dynamically
}                                       // not sure if this is how we want to do it in the end but its a start.


CourseModel.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true
    },
    courseCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    courseName:   { type: DataTypes.STRING, allowNull: false },
    program:      { type: DataTypes.STRING, allowNull: true },
    passRate:     { type: DataTypes.FLOAT, allowNull: true },
    averageGrade: { type: DataTypes.FLOAT, allowNull: true }
  },
  {
    sequelize,
    modelName: 'Course'
  }
);

//CourseModel.hasMany(ReviewModel, { foreignKey: 'c_id', as: 'reviews' });
//ReviewModel.belongsTo(CourseModel, { foreignKey: 'c_id', as: 'course' });