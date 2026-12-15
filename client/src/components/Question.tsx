import { FC } from "react";
import { QuestionType } from "@/types/server.types";
import data from "../../structure/tests.json"

interface Props {
    type: QuestionType
}

type Fields = 'name' | 'avatar'

const Question: FC<Props> = ({ type }) => {

    const getQuestInfo = (type: QuestionType, field: Fields) => {
       return data[type][field]
    }


    return (
        <div style={{backgroundImage: `url(${getQuestInfo(type, 'avatar')})`}} className="quest">
            <span className="quest-name">{getQuestInfo(type, 'name')}</span>
        </div>
    )
}

export default Question