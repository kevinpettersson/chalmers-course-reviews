import { initDB } from "../src/db/conn";
import { beforeAll } from 'vitest';

beforeAll(async () => {
  console.log('beforeAll')
  await initDB();
})
