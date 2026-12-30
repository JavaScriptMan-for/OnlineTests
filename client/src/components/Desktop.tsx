import { FC } from "react";
import { useDroppable } from "@dnd-kit/core";
import { IQuestion } from "@/types/server.types";
import { useAppSelector } from "@/store/store";
import '@styles/desktop.scss'

interface OneVariantStructureProps {
    variants: string[],
    true_variant: number
}

const OneVariantStructure: FC<OneVariantStructureProps> = ({ variants, true_variant }) => {
 return (
    <div className="desktop-variants">
        { variants && variants.map((variant: string) => 
            <p>{variant}</p>
        )      
        }
    </div>
 )
}

const Desktop: FC = () => {
    const { setNodeRef, isOver } = useDroppable({id: "desktop"})
    const questions = useAppSelector(state => state.app.questions)

    const getQuestionStructure = (question: IQuestion) => {
        switch(question.type_question) {
            case 'variant_one': return <OneVariantStructure variants={question.variants} true_variant={question.true_variant}/>
        }
    }

    return (
        <div
         ref={setNodeRef}
         id="desktop"
         className={isOver ? "drag-over" : ""}
         >
        { questions &&
            questions.map((question: IQuestion) => 
                <div className="desktop-question">
                <div className="desktop-fields">
                    <span className="desktop-field">Вопрос:</span>
                    <p className="desktop-question-name">{question.name}</p>
                </div>
                    <span className="desktop-field">Варианты ответа:</span>
                    {getQuestionStructure(question)}
                </div>
            )
        }
        </div>
    )
}

export default Desktop