import { FC } from "react";
import { QuestionType } from "@/types/server.types";
import data from "../../structure/tests.json"
import { useDraggable } from "@dnd-kit/core";

interface Props {
    type: QuestionType
}

type Fields = 'name' | 'avatar' | 'type'

const Question: FC<Props> = ({ type }) => {

    const getQuestInfo = (type: QuestionType, field: Fields) => {
       return data[type][field]
    }

    const { 
        attributes,
        transform,
        listeners,
        setNodeRef,
        isDragging
     } = useDraggable({
        id: getQuestInfo(type, 'type')
    })

    const style = {
        transform: transform
        ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
        : undefined,
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grab' : 'pointer',
    };

    return (
        <div
         ref={setNodeRef}
         id={getQuestInfo(type, 'name')}
         style={{backgroundImage: `url(${getQuestInfo(type, 'avatar')})`, ...style}}
         className="quest"
         {...attributes}
         {...listeners}
         
         >
            <span className="quest-name">{getQuestInfo(type, 'name')}</span>
        </div>
    )
}

export default Question