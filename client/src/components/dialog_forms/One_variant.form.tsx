import { FC, useState } from "react";
import Select from "../Select";


const Variant: FC<{key: string}> = ({ key }) => {
    const [inputType, setInputType] = useState<string>('Text')
    return (
        <div key={key} className="variant">
            {inputType == 'Text' ?
            <input type="text" /> :
            <input type="file"/>}
            <Select placeholder="Text" options={['Text', 'File']} onChange={(val) => setInputType(val)} value={inputType}/>
        </div>
    )
}

const OneVariantForm: FC = () => {
    const [inputType, setInputType] = useState<string>('Text')
    const [currentVariant, setCurrentVariant] = useState<string | File>('')

    const [variantsInputs, setVariantsInputs] = useState<number[]>([])

    const handleClick = () => {
        setVariantsInputs(prev => [...prev, Date.now()])
    }
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault()
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)}>
            <span>Вопрос</span>
            <div>
                {inputType == 'Text' ?
                <input type="text" /> :
                <input type="file"/>}
                <Select placeholder="Text" options={['Text', 'File']} onChange={(val) => setInputType(val)} value={inputType}/>
            </div>
            <span>Варианты ответа</span>
            <button type="button" onClick={handleClick}>Добавить вариант ответа</button>
            { variantsInputs.map((id: number) =>
                <Variant key={id.toString()}/>
            )}
        </form>
    ) 
}

export default OneVariantForm