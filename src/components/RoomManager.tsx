import React, { useState } from "react";
import { RoomType } from "../types";
import useRoomManagement from "../hooks/useRoomManagement";
import RoomList from "./RoomList";
import CreateRoomModal from "./CreateRoomModal";
import Whiteboard from "./Whiteboard";
import styles from "./RoomManager.module.css";

export default function RoomManager() {
    const {
        rooms,
        currentRoomId,
        isLoading,
        createRoom,
        joinRoom,
        leaveRoom,
        deleteRoom,
        getCurrentRoom,
    } = useRoomManagement();

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showRoomList, setShowRoomList] = useState(true);

    const currentRoom = getCurrentRoom();

    const handleCreateRoom = async (name: string, type: RoomType) => {
        createRoom(name, type);
        setShowCreateModal(false);
        setShowRoomList(false);
    };

    const handleJoinRoom = (roomId: string) => {
        joinRoom(roomId);
        setShowRoomList(false);
    };

    const handleLeaveRoom = () => {
        leaveRoom(currentRoomId!);
        setShowRoomList(true);
    };

    const handleDeleteRoom = (roomId: string) => {
        if (window.confirm("Tem certeza que deseja deletar esta sala? Esta ação não pode ser desfeita.")) {
            deleteRoom(roomId);
            if (currentRoomId === roomId) {
                setShowRoomList(true);
            }
        }
    };

    const handleBackToRooms = () => {
        setShowRoomList(true);
    };

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Carregando...</p>
                </div>
            </div>
        );
    }

    if (showRoomList) {
        return (
            <div className={styles.container}>
                <RoomList
                    rooms={rooms}
                    currentRoomId={currentRoomId}
                    onJoinRoom={handleJoinRoom}
                    onDeleteRoom={handleDeleteRoom}
                    onCreateRoom={() => setShowCreateModal(true)}
                    isLoading={isLoading}
                />
                <CreateRoomModal
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onCreateRoom={handleCreateRoom}
                />
            </div>
        );
    }

    if (currentRoom) {
        return <Whiteboard roomId={currentRoom.id} onBack={handleBackToRooms} />;
    }

    return (
        <div className={styles.container}>
            <div className={styles.error}>
                <h2>Erro</h2>
                <p>Não foi possível carregar a sala. Tente novamente.</p>
                <button className={styles.backButton} onClick={handleBackToRooms}>
                    Voltar às Salas
                </button>
            </div>
        </div>
    );
}
