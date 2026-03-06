import { app } from "./start";
import { sequelize } from "./db/conn";
import path from "path";
import "./db/course.db";
import "./db/review.db";
import "./db/associations";
import express from "express";

const PORT : number = 3000;

(async () => {
  await sequelize.sync({ alter: true, force: false

   });
  console.log("Database synced");


   const courseService = await import("./service/CourseDBService");
   await courseService.CourseDBService.getInstance();

   const userService = await import("./service/UserDBService");
   await userService.UserDBService.getInstance();

  //ENABLE THIS CODE TO FILL DATABASE
  /*
  const { fillDatabaseService } = await import( "./service/fill.database.service");
  const courseAPIService = fillDatabaseService.getInstance();
  await courseAPIService.fillAllDemo(); 
  */

})();

// Serve frontend build
app.use(express.static(path.join(__dirname, "../public")));

// Fallback route for SPA
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
});