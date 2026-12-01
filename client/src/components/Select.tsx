import { FC } from "react";
import '@styles/auth.scss'

interface Props {
    options: string[],
    placeholder: string
    id?: string,
    onChange: (value: string) => void,
    value: string
}

const Select: FC<Props> = ({ options, placeholder, id, onChange, value }) => {

    return (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
            <option id="placeholder" value="" disabled selected hidden>{placeholder}</option>
            {
                options.map(option => 
                    <option key={option} value={option}>{option}</option>
                )
            }   
        </select>
    )
}

export default Select