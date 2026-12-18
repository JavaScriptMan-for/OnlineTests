import { FC, useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { IQuestion } from "@/types/server.types";

const Desktop: FC = () => {
    const { setNodeRef, isOver } = useDroppable({id: "desktop"})
    const [questions, setQuestions] = useState<IQuestion>([])

    return (
        <div
         ref={setNodeRef}
         id="desktop"
         className={isOver ? "drag-over" : ""}
         >
            
        </div>
    )
}

export default Desktop