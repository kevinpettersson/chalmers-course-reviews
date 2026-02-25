import { Sequelize } from "sequelize";
import  dotenv  from 'dotenv'

dotenv.config()

export let sequelize: Sequelize;

// If we are running tests a in-memory database will be used.
if (process.env.NODE_ENV === "test") {
   sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false
  });
} else {

  if (!process.env.DB_URL) {
    throw new Error("DB_URL is not defined");
  }

  sequelize = new Sequelize(process.env.DB_URL, { logging: false });

}

// This function is used inside setupFile.ts inside the test folder
export async function initDB() {

  // Import models
  await import("./course.db");
  await import("./review.db");
  await import("./associations");

  // Sync database
  await sequelize.sync({ force: true });
}