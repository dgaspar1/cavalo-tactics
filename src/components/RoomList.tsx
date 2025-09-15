import React from "react";
import { Room, RoomType } from "../types";
import styles from "./RoomList.module.css";

type Props = {
    rooms: Room[];
    currentRoomId: string | null;
    onJoinRoom: (roomId: string) => void;
    onDeleteRoom: (roomId: string) => void;
    onCreateRoom: () => void;
    isLoading: boolean;
};

export default function RoomList({
    rooms,
    currentRoomId,
    onJoinRoom,
    onDeleteRoom,
    onCreateRoom,
    isLoading,
}: Props) {

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        }).format(date);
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

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>Salas Disponíveis</h2>
                <button className={styles.createButton} onClick={onCreateRoom}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Criar Nova Sala
                </button>
            </div>

            {rooms.length === 0 ? (
                <div className={styles.empty}>
                    <p>Nenhuma sala disponível no momento.</p>
                    <button className={styles.createButton} onClick={onCreateRoom}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Criar sua primeira sala
                    </button>
                </div>
            ) : (
                <table className={styles.roomTable}>
                    <thead className={styles.tableHeader}>
                        <tr>
                            <th>Nome da Sala</th>
                            <th>Tipo</th>
                            <th>Participantes</th>
                            <th>Data de Criação</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rooms.map(room => (
                            <tr key={room.id} className={styles.roomRow}>
                                <td>
                                    <span className={styles.roomName}>{room.name}</span>
                                </td>
                                <td>
                                    <span className={`${styles.typeBadge} ${room.type === RoomType.Public ? styles.public : styles.private}`}>
                                        {room.type}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.participantCount}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                                        {room.participantCount}
                                    </div>
                                </td>
                                <td className={styles.date}>{formatDate(room.createdAt)}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        {currentRoomId === room.id ? (
                                            <span className={styles.currentRoom}>Sala Atual</span>
                                        ) : (
                                            <button className={styles.joinButton} onClick={() => onJoinRoom(room.id)}>
                                                Entrar
                                            </button>
                                        )}
                                        {room.isOwner && (
                                            <button className={styles.deleteButton} onClick={() => onDeleteRoom(room.id)} title="Deletar sala">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
