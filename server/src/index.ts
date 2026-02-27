import { app } from "./start";
import { sequelize } from "./db/conn";
import "./db/course.db";
import "./db/review.db";
import "./db/associations";

const PORT : number = 8080;

(async () => {
  await sequelize.sync({ alter: true, force: false });
  console.log("Database synced");

 

//ENABLE THIS CODE TO FILL DATABASE
 /*  const { fillDatabaseService } = await import( "./service/fill.database.service");
  const courseService = fillDatabaseService.getInstance();
  await courseService.fillAllDemo();  */

})();

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
});