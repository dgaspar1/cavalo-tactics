import { useState, useEffect, useCallback } from "react";
import { Room, RoomType, RoomListState } from "../types";
import { nanoid } from "nanoid";

const STORAGE_KEY = "cavalo-tactics-rooms";

export default function useRoomManagement() {
  const [state, setState] = useState<RoomListState>({
    rooms: [],
    currentRoomId: null,
    isLoading: true,
  });

  // Carregar salas do localStorage
  useEffect(() => {
    const loadRooms = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const rooms = JSON.parse(stored).map((room: any) => ({
            ...room,
            createdAt: new Date(room.createdAt),
            lastAccessed: new Date(room.lastAccessed),
          }));
          setState(prev => ({ ...prev, rooms, isLoading: false }));
        } else {
          setState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (error) {
        console.error("Erro ao carregar salas:", error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    };

    loadRooms();
  }, []);

  // Salvar salas no localStorage
  const saveRooms = useCallback((rooms: Room[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
    } catch (error) {
      console.error("Erro ao salvar salas:", error);
    }
  }, []);

  // Criar nova sala
  const createRoom = useCallback((name: string, type: RoomType) => {
    const newRoom: Room = {
      id: `cavalo-tactics-${nanoid()}`,
      name,
      type,
      createdAt: new Date(),
      lastAccessed: new Date(),
      participantCount: 1,
      isOwner: true,
    };

    setState(prev => {
      const updatedRooms = [...prev.rooms, newRoom];
      saveRooms(updatedRooms);
      return {
        ...prev,
        rooms: updatedRooms,
        currentRoomId: newRoom.id,
      };
    });

    return newRoom;
  }, [saveRooms]);

  // Entrar em uma sala
  const joinRoom = useCallback((roomId: string) => {
    setState(prev => {
      const updatedRooms = prev.rooms.map(room =>
        room.id === roomId
          ? { ...room, lastAccessed: new Date(), participantCount: room.participantCount + 1 }
          : room
      );
      saveRooms(updatedRooms);
      return {
        ...prev,
        rooms: updatedRooms,
        currentRoomId: roomId,
      };
    });
  }, [saveRooms]);

  // Sair de uma sala
  const leaveRoom = useCallback((roomId: string) => {
    setState(prev => {
      const updatedRooms = prev.rooms.map(room =>
        room.id === roomId
          ? { ...room, participantCount: Math.max(0, room.participantCount - 1) }
          : room
      );
      saveRooms(updatedRooms);
      return {
        ...prev,
        currentRoomId: null,
        rooms: updatedRooms,
      };
    });
  }, [saveRooms]);

  // Deletar sala (apenas o dono pode)
  const deleteRoom = useCallback((roomId: string) => {
    setState(prev => {
      const updatedRooms = prev.rooms.filter(room => room.id !== roomId);
      saveRooms(updatedRooms);
      return {
        ...prev,
        rooms: updatedRooms,
        currentRoomId: prev.currentRoomId === roomId ? null : prev.currentRoomId,
      };
    });
  }, [saveRooms]);

  // Obter sala atual
  const getCurrentRoom = useCallback(() => {
    return state.rooms.find(room => room.id === state.currentRoomId) || null;
  }, [state.rooms, state.currentRoomId]);

  // Obter salas públicas
  const getPublicRooms = useCallback(() => {
    return state.rooms.filter(room => room.type === RoomType.Public);
  }, [state.rooms]);

  // Obter salas do usuário
  const getUserRooms = useCallback(() => {
    return state.rooms.filter(room => room.isOwner);
  }, [state.rooms]);

  return {
    ...state,
    createRoom,
    joinRoom,
    leaveRoom,
    deleteRoom,
    getCurrentRoom,
    getPublicRooms,
    getUserRooms,
  };
}
