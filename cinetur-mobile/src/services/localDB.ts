// src/services/localDB.ts
import * as SQLite from 'expo-sqlite';
import { Ticket } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

async function getDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('cinetur.db');
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tickets (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL,
        synced_at TEXT NOT NULL
      );
    `);
  }
  return db;
}

export const localDB = {
  async saveTicket(ticket: Ticket) {
    const database = await getDB();
    await database.runAsync(
      'INSERT OR REPLACE INTO tickets (id, data, synced_at) VALUES (?, ?, ?)',
      [ticket.id, JSON.stringify(ticket), new Date().toISOString()]
    );
  },

  async getTickets(): Promise<Ticket[]> {
    const database = await getDB();
    const rows = await database.getAllAsync<{ id: string; data: string }>(
      'SELECT * FROM tickets ORDER BY synced_at DESC'
    );
    return rows.map((r) => JSON.parse(r.data));
  },

  async getTicket(id: string): Promise<Ticket | null> {
    const database = await getDB();
    const row = await database.getFirstAsync<{ data: string }>(
      'SELECT data FROM tickets WHERE id = ?',
      [id]
    );
    return row ? JSON.parse(row.data) : null;
  },

  async deleteTicket(id: string) {
    const database = await getDB();
    await database.runAsync('DELETE FROM tickets WHERE id = ?', [id]);
  },

  async clearAll() {
    const database = await getDB();
    await database.execAsync('DELETE FROM tickets');
  },
};
