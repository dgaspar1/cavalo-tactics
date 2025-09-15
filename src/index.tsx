import React, { useState } from "react";
import { RoomProvider } from "@liveblocks/react";
import { LiveMap, LiveList, LiveObject } from "@liveblocks/client";
import { Room as RoomType_, RoomType } from "./types";
import useApiRooms from "./hooks/useApiRooms";
import RoomList from "./components/RoomList";
import CreateRoomModal from "./components/CreateRoomModal";
import Whiteboard from "./components/Whiteboard";
import styles from "./components/RoomManager.module.css";

function AppContent() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const {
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
    } = useApiRooms();

    const handleCreateRoom = (name: string, type: RoomType) => {
        createRoom(name, type);
        setShowCreateModal(false);
    };

    const handleJoinRoom = (roomId: string) => {
        joinRoom(roomId);
    };

    const handleLeaveRoom = () => {
        if (currentRoomId) {
            leaveRoom(currentRoomId);
        }
    };

    const handleDeleteRoom = (roomId: string) => {
        deleteRoom(roomId);
    };

    const handleBackToRooms = () => {
        handleLeaveRoom();
    };

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Carregando salas...</p>
                </div>
            </div>
        );
    }

    if (currentRoomId) {
        const currentRoom = getCurrentRoom();
        if (!currentRoom) {
            return (
                <div className={styles.container}>
                    <div className={styles.error}>
                        <p>Sala não encontrada</p>
                        <button onClick={handleBackToRooms} className={styles.backButton}>
                            ← Voltar às Salas
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <RoomProvider
                id={currentRoomId}
                initialPresence={{
                    selection: [],
                    cursor: null,
                    pencilDraft: null,
                    penColor: null,
                }}
                initialStorage={{
                    layers: new LiveMap(),
                    layerIds: new LiveList([]),
                    sharedRooms: new LiveList([]),
                    currentUser: new LiveObject({ id: "", name: "" }),
                }}
            >
                <Whiteboard roomId={currentRoomId} onBack={handleBackToRooms} />
            </RoomProvider>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.roomListContainer}>
                <RoomList
                    rooms={rooms}
                    currentRoomId={currentRoomId}
                    onJoinRoom={handleJoinRoom}
                    onDeleteRoom={handleDeleteRoom}
                    onCreateRoom={() => setShowCreateModal(true)}
                    isLoading={isLoading}
                />
            </div>

            {showCreateModal && (
                <CreateRoomModal
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onCreateRoom={handleCreateRoom}
                />
            )}
        </div>
    );
}

export default function Room() {
    return <AppContent />;
}