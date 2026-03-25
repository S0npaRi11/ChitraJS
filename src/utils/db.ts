// create a class to store game data in indexed db. Allow event hub based storing and accessing of the data. This will allow us to store game progress, settings, and other data in a persistent way.
import { openDB } from 'idb';
import type { DBSchema } from 'idb';

interface GameDB extends DBSchema {
  gameData: {
    key: string;
    value: any;
  };
}

class DB {
  private dbPromise: Promise<import('idb').IDBPDatabase<GameDB>>;
    constructor() {
        this.dbPromise = openDB<GameDB>('game-db', 1, {
            upgrade(db) {
                db.createObjectStore('gameData');
            }
        });
    }

    async setItem(key: string, value: any) {
        const db = await this.dbPromise;
        const tx = db.transaction('gameData', 'readwrite');
        await tx.objectStore('gameData').put(value, key);
        await tx.done;
    }

    async getItem(key: string) {
        const db = await this.dbPromise;
        const tx = db.transaction('gameData', 'readonly');

        const value = await tx.objectStore('gameData').get(key);
        await tx.done;
        return value;
    }

    async removeItem(key: string) {
        const db = await this.dbPromise;
        const tx = db.transaction('gameData', 'readwrite');
        await tx.objectStore('gameData').delete(key);
        await tx.done;
    }

    async clear() {
        const db = await this.dbPromise;
        const tx = db.transaction('gameData', 'readwrite');
        await tx.objectStore('gameData').clear();
        await tx.done;
    }

}

export const db = new DB();