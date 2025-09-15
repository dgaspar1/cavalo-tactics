import React, { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

// Componente simples que apenas passa os children
// A lista de salas agora é gerenciada via API, não Liveblocks
export default function GlobalRoomProvider({ children }: Props) {
    return <>{children}</>;
}
