import { FC, useState } from "react";
import "@/styles/test-constructor.scss"
import Question from "@/components/Question";
import { DndContext, DragOverlay, DragStartEvent } from "@dnd-kit/core";
import Desktop from "@/components/Desktop";


const TestConstructorPage: FC = () => {

    const [activeId, setActiveId] = useState<string | null>(null);


    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(String(event.active.id));

    };

    return (
        <DndContext
        onDragStart={handleDragStart}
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
        </DndContext>
    )
}

export default TestConstructorPage