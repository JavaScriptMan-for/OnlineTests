import { FC  } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "@/components/Loading";
import '@styles/create_test.scss'
import { useQuery } from "@tanstack/react-query";
import TestsMethods from "@/methods/test.methods";
import { ITest } from "@/types/server.types";

const CreateTestPage: FC = () => {
    const nav = useNavigate()
    const tests = useQuery({
        queryKey: ['get-tests'],
        queryFn: TestsMethods.get_tests
    })

    const length_limit = (str: string, limit: number): string =>  {
        if(str.length > limit) {
            return str.slice(0, limit + 1) + '...'
        } else {
            return str
        }
    }


    return (
        <div id="create-test-page">
            <h1>Панель для создания проверочных работ</h1>
            <div id="your-tests">
                <button id="add-test" onClick={() => nav('/test-constructor')}>+ создать тест</button>

                {tests.isLoading && <Loading />}
                {tests.isError && <p className="server-message">У вас нет созданных тестов</p>}
                {
                tests.data?.map((test: ITest) => 
                    <div key={test._id} className="block">
                        <span className="test-name">{length_limit(test.name, 60)}</span>
                        <span className="test-description">{test.description ? length_limit(test.description, 120) : 'Нет описания...'}</span>
                        <button className="test-show-button">Посмотреть тест</button>
                    </div>
                )
                }
            </div>
        </div>
    )
}

export default CreateTestPage