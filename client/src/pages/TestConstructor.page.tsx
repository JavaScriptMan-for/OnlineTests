import { FC, ReactNode, useState } from "react";
import "@/styles/test-constructor.scss"
import Question from "@/components/Question";
import { DndContext, DragOverlay, DragStartEvent, DragEndEvent } from "@dnd-kit/core";
import Desktop from "@/components/Desktop";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setCurrentType } from "@/store/app.slice";
import { QuestionType } from "@/types/server.types";

import OneVariantForm from "@/components/dialog_forms/One_variant.form";
import ManyVariantsForm from "@/components/dialog_forms/Many_variants.form"
import ComparisonForm from "@/components/dialog_forms/Comparison.form"
import WrittenForm from "@components/dialog_forms/Written.form"
import ExtendedForm from "@/components/dialog_forms/Extended.form"

const TestConstructorPage: FC = () => {
    const dispatch = useAppDispatch()
    const [activeId, setActiveId] = useState<string | null>(null);
    const current_type = useAppSelector(state => state.app.current_type)


    const getFormType = (ct: QuestionType): ReactNode => {
        switch(ct) {
            case 'variant_one': return <OneVariantForm /> 
            case 'variants_many': return <ManyVariantsForm />
            case 'comparison': return <ComparisonForm />
            case 'written': return <WrittenForm />
            case 'extended': return <ExtendedForm />
            default: <p className="server-message">Такого типа формы не существует</p>
        }
    }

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

    const closeModal = () => {
        const dialog: HTMLDialogElement | null = document.querySelector('#form-dialog')
        dialog && dialog.close()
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
                <span onClick={closeModal} className="close-modal">✕</span>
                {current_type && getFormType(current_type)}
            </dialog>
        </DndContext>
    )
}

export default TestConstructorPage