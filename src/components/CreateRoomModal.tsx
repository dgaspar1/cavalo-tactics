import React, { useState } from "react";
import { RoomType } from "../types";
import styles from "./CreateRoomModal.module.css";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onCreateRoom: (name: string, type: RoomType) => void;
};

export default function CreateRoomModal({ isOpen, onClose, onCreateRoom }: Props) {
    const [roomName, setRoomName] = useState("");
    const [roomType, setRoomType] = useState<RoomType>(RoomType.Public);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!roomName.trim()) return;

        setIsSubmitting(true);
        try {
            await onCreateRoom(roomName.trim(), roomType);
            setRoomName("");
            setRoomType(RoomType.Public);
            onClose();
        } catch (error) {
            console.error("Erro ao criar sala:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (!isSubmitting) {
            setRoomName("");
            setRoomType(RoomType.Public);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={handleClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2>Criar Nova Sala</h2>
                    <button className={styles.closeButton} onClick={handleClose} disabled={isSubmitting}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="roomName" className={styles.label}>
                            Nome da Sala
                        </label>
                        <input
                            id="roomName"
                            type="text"
                            value={roomName}
                            onChange={(e) => setRoomName(e.target.value)}
                            placeholder="Digite o nome da sala"
                            className={styles.input}
                            required
                            disabled={isSubmitting}
                            maxLength={50}
                        />
                        <small className={styles.helpText}>
                            Máximo 50 caracteres ({roomName.length}/50)
                        </small>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Tipo da Sala</label>
                        <div className={styles.radioGroup}>
                            <label className={styles.radioOption}>
                                <input
                                    type="radio"
                                    name="roomType"
                                    value={RoomType.Public}
                                    checked={roomType === RoomType.Public}
                                    onChange={(e) => setRoomType(e.target.value as RoomType)}
                                    disabled={isSubmitting}
                                />
                                <div className={styles.radioContent}>
                                    <div className={styles.radioTitle}>Pública</div>
                                    <div className={styles.radioDescription}>
                                        Qualquer pessoa pode encontrar e entrar na sala
                                    </div>
                                </div>
                            </label>

                            <label className={styles.radioOption}>
                                <input
                                    type="radio"
                                    name="roomType"
                                    value={RoomType.Private}
                                    checked={roomType === RoomType.Private}
                                    onChange={(e) => setRoomType(e.target.value as RoomType)}
                                    disabled={isSubmitting}
                                />
                                <div className={styles.radioContent}>
                                    <div className={styles.radioTitle}>Privada</div>
                                    <div className={styles.radioDescription}>
                                        Apenas pessoas com o link podem entrar na sala
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={handleClose}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className={styles.createButton}
                            disabled={!roomName.trim() || isSubmitting}
                        >
                            {isSubmitting ? "Criando..." : "Criar Sala"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
