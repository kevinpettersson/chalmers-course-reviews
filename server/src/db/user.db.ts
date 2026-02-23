import { Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from 'sequelize'
import { sequelize } from './conn'

export class UserModel extends Model<InferAttributes<UserModel>, InferCreationAttributes<UserModel>> {
  declare email          : CreationOptional<string>
  declare password_hash  : string;
  declare name     : string;
}
UserModel.init({
      email: {
      type: DataTypes.STRING,
      allowNull: false,
      primaryKey: true  
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }

},
  {
    sequelize,
    tableName: 'users'
  }
)