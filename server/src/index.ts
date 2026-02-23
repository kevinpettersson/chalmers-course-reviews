import { app } from "./start";
const PORT : number = 8080;

import { sequelize } from "./db/conn";
import "./db/course.db";
import "./db/review.db";
import "./db/associations";

(async () => {
  await sequelize.sync({ alter: true, force: true });
  console.log("Database synced");

    const { UsersService } = await import('./service/users.service');
    const usersService = UsersService.getInstance();
    await usersService.initialize();

    // temporary test to fill the db with some course
    const { CourseDBService } = await import('./service/CourseDBService')
    const courseService = CourseDBService.getInstance();
    // ta bort kommentaren här en gång för att fylla er lokala databas instans men ni måste kommentera ut raden om ni startar om servern annars krachsar servern lol
    // detta är endast för att testa
    await courseService.initialize();
})();

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
});