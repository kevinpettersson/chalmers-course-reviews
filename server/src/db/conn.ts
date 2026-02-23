import { Sequelize } from 'sequelize';
import './user.db'; 
export const sequelize = new Sequelize('postgres://postgres@localhost:5432');

(async () => {
    await sequelize.sync({alter: true, force: false})


    const { UsersService } = await import('../service/users.service');
    const usersService = UsersService.getInstance();
    await usersService.initialize();
})()