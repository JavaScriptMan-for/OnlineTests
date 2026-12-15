import { FC } from "react";
import "@/styles/test-constructor.scss"
import Question from "@/components/Question";


const TestConstructorPage: FC = () => {
    return (
        <main id="test-constructor">
            <div id="desktop">

            </div>
            <div id="panel">
               <Question type="variant_one"/>
               <Question type="variants_many"/>
               <Question type="comparison"/>
               <Question type="written"/>
               <Question type="extended"/>
            </div>
        </main>
    )
}

export default TestConstructorPage