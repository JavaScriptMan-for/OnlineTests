import { Request, Response } from "express";
import Test, { ITest } from "@/models/Tests.model";

class TestsController {
    public async create_test(req: Request<{}, {}, ITest>, res: Response) {
        try {
            const { name, description, maxPoints, questions } = req.body

            const user = req.user!;

            const test = new Test({
                userId: user.userId,
                name,
                description,
                maxPoints,
                questions
            })

            if(!test) return res.status(400).json({message: "Не удалось создать тест"})
                
            await test.save()

            return res.status(200).json({message: "Тест успешно создан!", data: {test}})
        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ошибка сервера'})
        }
    }
}

export default TestsController;