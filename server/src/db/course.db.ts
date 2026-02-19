import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from 'sequelize'
import { sequelize } from './conn'

export class CourseModel extends Model<InferAttributes<CourseModel>, InferCreationAttributes<CourseModel>> {
  declare id          : CreationOptional<number>
  declare courseCode  : string;
  declare courseName  : string;
  declare program     : string;
  declare passRate    : number;
  declare averageGrade: number;
}

TaskModel.init(
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: false,
      primaryKey: true
    },
    courseCode: {
      type: DataTypes.STRING,
      allowNull: false
    },
    courseName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    program: {
        type: DataTypes.STRING,
        allowNull: false
    },
    passRate: {
        type: DataTypes.number,
        allowNull: false
    },
    averageGrade: {
        type: DataTypes.number,
        allowNull: false
    }
  },
  {
    sequelize,
  }
)