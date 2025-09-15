import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import { Room, RoomType } from '../types';

let db: Database | null = null;

export async function getDatabase(): Promise<Database> {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'rooms.sqlite');
    
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    });

    // Criar tabela se não existir
    await db.exec(`
      CREATE TABLE IF NOT EXISTS rooms (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        last_accessed INTEGER NOT NULL,
        participant_count INTEGER DEFAULT 0,
        owner_id TEXT,
        is_active INTEGER DEFAULT 1
      )
    `);

    console.log(`Database initialized at: ${dbPath}`);
  }

  return db;
}

export async function getAllRooms(): Promise<Room[]> {
  const database = await getDatabase();
  
  // Limpar salas inativas há mais de 1 hora
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  await database.run(
    'UPDATE rooms SET is_active = 0 WHERE last_accessed < ? AND participant_count = 0',
    [oneHourAgo]
  );

  const rows = await database.all(
    'SELECT * FROM rooms WHERE is_active = 1 ORDER BY last_accessed DESC'
  );

  return rows.map(row => ({
    id: row.id,
    name: row.name,
    type: row.type as RoomType,
    createdAt: new Date(row.created_at),
    lastAccessed: new Date(row.last_accessed),
    participantCount: row.participant_count,
    isOwner: false, // Será definido no frontend baseado no usuário atual
  }));
}

export async function createRoom(roomData: {
  name: string;
  type: RoomType;
  ownerId: string;
}): Promise<Room> {
  const database = await getDatabase();
  
  const room = {
    id: `cavalo-tactics-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: roomData.name,
    type: roomData.type,
    createdAt: new Date(),
    lastAccessed: new Date(),
    participantCount: 1,
    isOwner: true,
  };

  await database.run(
    `INSERT INTO rooms (id, name, type, created_at, last_accessed, participant_count, owner_id, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      room.id,
      room.name,
      room.type,
      room.createdAt.getTime(),
      room.lastAccessed.getTime(),
      room.participantCount,
      roomData.ownerId,
      1
    ]
  );

  return room;
}

export async function updateRoom(roomId: string, updates: {
  participantCount?: number;
  lastAccessed?: Date;
}): Promise<Room | null> {
  const database = await getDatabase();
  
  const setClause = [];
  const values = [];

  if (updates.participantCount !== undefined) {
    setClause.push('participant_count = ?');
    values.push(updates.participantCount);
  }

  if (updates.lastAccessed) {
    setClause.push('last_accessed = ?');
    values.push(updates.lastAccessed.getTime());
  }

  if (setClause.length === 0) {
    return null;
  }

  values.push(roomId);

  await database.run(
    `UPDATE rooms SET ${setClause.join(', ')} WHERE id = ?`,
    values
  );

  const row = await database.get('SELECT * FROM rooms WHERE id = ?', [roomId]);
  
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    type: row.type as RoomType,
    createdAt: new Date(row.created_at),
    lastAccessed: new Date(row.last_accessed),
    participantCount: row.participant_count,
    isOwner: false,
  };
}

export async function deleteRoom(roomId: string): Promise<boolean> {
  const database = await getDatabase();
  
  const result = await database.run('DELETE FROM rooms WHERE id = ?', [roomId]);
  
  return (result.changes || 0) > 0;
}

export async function getRoomById(roomId: string): Promise<Room | null> {
  const database = await getDatabase();
  
  const row = await database.get('SELECT * FROM rooms WHERE id = ?', [roomId]);
  
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    type: row.type as RoomType,
    createdAt: new Date(row.created_at),
    lastAccessed: new Date(row.last_accessed),
    participantCount: row.participant_count,
    isOwner: false,
  };
}
