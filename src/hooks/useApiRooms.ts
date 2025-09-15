import { useState, useEffect, useCallback } from "react";
import { Room, RoomType } from "../types";

export default function useApiRooms() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoomId, setCurrentRoomId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar salas da API
  const loadRooms = useCallback(async () => {
    try {
      const response = await fetch('/api/rooms');
      if (response.ok) {
        const data = await response.json();
        const parsedRooms = data.map((room: any) => ({
          ...room,
          createdAt: new Date(room.createdAt),
          lastAccessed: new Date(room.lastAccessed),
        }));
        setRooms(parsedRooms);
      }
    } catch (error) {
      console.error('Erro ao carregar salas:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Criar nova sala
  const createRoom = useCallback(async (name: string, type: RoomType) => {
    try {
      const response = await fetch('/api/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          type,
          ownerId: `user-${Math.random().toString(36).substr(2, 9)}`,
        }),
      });

      if (response.ok) {
        const newRoom = await response.json();
        const parsedRoom = {
          ...newRoom,
          createdAt: new Date(newRoom.createdAt),
          lastAccessed: new Date(newRoom.lastAccessed),
        };
        
        setRooms(prev => [...prev, parsedRoom]);
        setCurrentRoomId(parsedRoom.id);
        return parsedRoom;
      }
    } catch (error) {
      console.error('Erro ao criar sala:', error);
    }
  }, []);

  // Entrar em uma sala
  const joinRoom = useCallback(async (roomId: string) => {
    try {
      const room = rooms.find(r => r.id === roomId);
      if (room) {
        const response = await fetch('/api/rooms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            roomId,
            updates: {
              participantCount: room.participantCount + 1,
            },
          }),
        });

        if (response.ok) {
          const updatedRoom = await response.json();
          setRooms(prev => prev.map(r => 
            r.id === roomId ? {
              ...updatedRoom,
              createdAt: new Date(updatedRoom.createdAt),
              lastAccessed: new Date(updatedRoom.lastAccessed),
            } : r
          ));
          setCurrentRoomId(roomId);
        }
      }
    } catch (error) {
      console.error('Erro ao entrar na sala:', error);
    }
  }, [rooms]);

  // Sair de uma sala
  const leaveRoom = useCallback(async (roomId: string) => {
    try {
      const room = rooms.find(r => r.id === roomId);
      if (room) {
        const response = await fetch('/api/rooms', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            roomId,
            updates: {
              participantCount: Math.max(0, room.participantCount - 1),
            },
          }),
        });

        if (response.ok) {
          const updatedRoom = await response.json();
          setRooms(prev => prev.map(r => 
            r.id === roomId ? {
              ...updatedRoom,
              createdAt: new Date(updatedRoom.createdAt),
              lastAccessed: new Date(updatedRoom.lastAccessed),
            } : r
          ));
          setCurrentRoomId(null);
        }
      }
    } catch (error) {
      console.error('Erro ao sair da sala:', error);
    }
  }, [rooms]);

  // Deletar sala
  const deleteRoom = useCallback(async (roomId: string) => {
    try {
      const response = await fetch(`/api/rooms?roomId=${roomId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setRooms(prev => prev.filter(room => room.id !== roomId));
        if (currentRoomId === roomId) {
          setCurrentRoomId(null);
        }
      }
    } catch (error) {
      console.error('Erro ao deletar sala:', error);
    }
  }, [currentRoomId]);

  // Atualizar lista de salas periodicamente
  useEffect(() => {
    loadRooms();
    
    // Atualizar a cada 30 segundos
    const interval = setInterval(loadRooms, 30000);
    
    return () => clearInterval(interval);
  }, [loadRooms]);

  // Obter sala atual
  const getCurrentRoom = useCallback(() => {
    return rooms.find(room => room.id === currentRoomId) || null;
  }, [rooms, currentRoomId]);

  // Obter salas públicas
  const getPublicRooms = useCallback(() => {
    return rooms.filter(room => room.type === RoomType.Public);
  }, [rooms]);

  // Obter salas do usuário (simulado - em produção, usar autenticação real)
  const getUserRooms = useCallback(() => {
    return rooms.filter(room => room.isOwner);
  }, [rooms]);

  return {
    rooms,
    currentRoomId,
    isLoading,
    createRoom,
    joinRoom,
    leaveRoom,
    deleteRoom,
    getCurrentRoom,
    getPublicRooms,
    getUserRooms,
    refreshRooms: loadRooms,
  };
}
