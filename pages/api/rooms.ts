import { NextApiRequest, NextApiResponse } from "next";
import { RoomType } from "../../src/types";
import {
  getAllRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getRoomById
} from "../../src/lib/database";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  // Configurar CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    switch (method) {
      case 'GET':
        // Listar todas as salas ativas
        const activeRooms = await getAllRooms();
        res.status(200).json(activeRooms);
        break;

      case 'POST':
        // Criar nova sala
        const { name, type, ownerId } = req.body;
        
        if (!name || !type) {
          res.status(400).json({ error: 'Nome e tipo são obrigatórios' });
          return;
        }

        const newRoom = await createRoom({
          name,
          type: type as RoomType,
          ownerId: ownerId || `user-${Date.now()}`,
        });

        res.status(201).json(newRoom);
        break;

      case 'PUT':
        // Atualizar sala (participantes, último acesso, etc.)
        const { roomId, updates } = req.body;
        
        const updatedRoom = await updateRoom(roomId, {
          ...updates,
          lastAccessed: new Date(),
        });

        if (!updatedRoom) {
          res.status(404).json({ error: 'Sala não encontrada' });
          return;
        }

        res.status(200).json(updatedRoom);
        break;

      case 'DELETE':
        // Deletar sala
        const { roomId: deleteRoomId } = req.query;
        
        const deleted = await deleteRoom(deleteRoomId as string);
        
        if (!deleted) {
          res.status(404).json({ error: 'Sala não encontrada' });
          return;
        }

        res.status(200).json({ message: 'Sala deletada com sucesso' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error('Erro na API de salas:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
}
