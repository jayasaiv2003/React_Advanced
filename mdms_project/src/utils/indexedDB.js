
import { openDB } from 'idb';

export const initDB = async () => {
  const db = await openDB('mdmsDB', 1, {
    upgrade(db) {
      db.createObjectStore('users', { keyPath: 'id', autoIncrement: true });
    },
  });
  return db;
};

export const addUser = async (user) => {
  const db = await initDB();
  await db.add('users', user);
};

export const getAllUsers = async () => {
  const db = await initDB();
  return await db.getAll('users');
};
