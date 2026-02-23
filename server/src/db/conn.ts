import { Sequelize } from 'sequelize';
export const sequelize = new Sequelize('postgres://postgres@localhost:5432');

(async () => {
    await sequelize.sync({alter: true, force: false})

    const { UsersService } = await import('../service/users.service');
    const usersService = UsersService.getInstance();
    await usersService.initialize();

    // temporary test to fill the db with some course
    const { CourseDBService } = await import('../service/CourseDBService')
    const courseService = CourseDBService.getInstance();
    await courseService.initialize();
})()