import { FC, useState } from "react";
import "@/styles/test-constructor.scss"
import Question from "@/components/Question";
import { DndContext, DragOverlay, DragStartEvent, DragEndEvent } from "@dnd-kit/core";
import Desktop from "@/components/Desktop";
import { useAppDispatch } from "@/store/store";
import { setCurrentType, addQuestion, removeQuestion } from "@/store/app.slice";
import { QuestionType } from "@/types/server.types";
import OneVariantForm from "@/components/dialog_forms/One_variant.form";

const TestConstructorPage: FC = () => {
    const dispatch = useAppDispatch()
    const [activeId, setActiveId] = useState<string | null>(null);


    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(String(event.active.id));
    };

    const handleDragEnd = (event: DragEndEvent) => {
        if(event.over?.id == 'desktop') {
            dispatch(setCurrentType(String(event.active.id) as QuestionType))
            showModal()
        }     
    }

    const showModal = () => {
        const dialog: HTMLDialogElement | null = document.querySelector('#form-dialog')
        dialog && dialog.showModal()
    }

    return (
        <DndContext
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        >
            <main id="test-constructor">  
                <Desktop />
                <div id="panel">
                <Question type="variant_one"/>
                <Question type="variants_many"/>
                <Question type="comparison"/>
                <Question type="written"/>
                <Question type="extended"/>
                </div>
                
            </main>
            <DragOverlay>
                {activeId && activeId ? (
                <Question type={activeId as any} />
                ) : null}
            </DragOverlay>
            <dialog open={false} id="form-dialog">
                <OneVariantForm />
            </dialog>
        </DndContext>
    )
}

export default TestConstructorPage