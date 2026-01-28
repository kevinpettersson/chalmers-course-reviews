import { app } from "./start";

const PORT : number = 8080;


import dotenv from 'dotenv';
dotenv.config();

const secret = process.env.JWT_SECRET;


app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
});
