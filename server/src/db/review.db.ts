import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from 'sequelize'
import { sequelize } from './conn'

export class Review extends Model<InferAttributes<Review>, InferCreationAttributes<Review>> {
  declare id: CreationOptional<number>;
  declare user: number;
  declare c_id: number;
  declare text: String;
  declare rating: number;
  }


  Review.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: false,
        primaryKey: true
      },
      user: {
        type: DataTypes.INTEGER,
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
    }
  )
  
/* Hur gör jag detta???
  Course.hasMany(Review)
  Review.belongsTo(Course)

  User.hasMany(Review)
  Review.belongsTo(User)

*/
  