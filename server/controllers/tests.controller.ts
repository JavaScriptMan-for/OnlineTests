import { Request, Response } from "express";
import Test, { ITest } from "@/models/Tests.model";

class TestsController {
    public async create_test(req: Request<{}, {}, ITest>, res: Response) {
        try {
            const { name, description, maxPoints, questions } = req.body

            const user = req.user!;

            if(user.role !== 'teacher') return res.status(403).json({message: "Тесты может создавать только учитель!"})

            //Проверка валидности каждого вопроса
            const validation_error_message = "Не валидные данные!"
            const maybeImageQuestionsTypes = ['variant_one', 'variants_many', 'written']

            for(const el of questions) { 
                if(maybeImageQuestionsTypes.includes(el.type_question)) {
                    if(!('isImage' in el)) return res.status(500).json({message: validation_error_message})
                }


                if(el.type_question == 'variant_one') {
                    if('variants' in el && 'true_variant' in el) {
                        if(Array.isArray(el['variants'])) continue;
                    } else {
                        return res.status(500).json({message: validation_error_message})
                    }
                }
                if(el.type_question == 'variants_many') {
                    if('variants' in el && 'true_variants' in el) {
                        if(Array.isArray(el['variants']) && Array.isArray(el['true_variants'])) continue;
                    } else {
                        return res.status(500).json({message: validation_error_message})
                    }
                }
                if(el.type_question == 'comparison') {
                    const fields = ['title_first_row', 'title_second_row', 'first_row', 'second_row', 'true_variants', "isImage1", 'isImage2']
                    if(fields.every((item) => item in el) && Array.isArray(el['first_row']) && Array.isArray(el['second_row'])) {
                        continue
                    } else {
                        return res.status(500).json({message: validation_error_message})
                    }
                }
                if(el.type_question == 'written') {
                    if('answer' in el && 'true_answer' in el) {
                        continue;
                    } else {
                        return res.status(500).json({message: validation_error_message})
                    }
                }
                if(el.type_question == 'extended') {
                    if('text' in el) {
                        continue
                    } else {
                        return res.status(500).json({message: validation_error_message})
                    }
                } else {
                    return res.status(500).json({message: validation_error_message})
                }
            }

            const files = req.files;
            const filenames: string[] = []

            if(Array.isArray(files) && files) {
                files.forEach((file: Express.Multer.File) => {
                    filenames.push(file.filename)
                })
            }

       
            const test = new Test({
                userId: user.userId,
                name,
                description,
                maxPoints,
                questions,
                images: files && filenames.length > 0 ? filenames : null
            })

            if(!test) return res.status(400).json({message: "Не удалось создать тест"})
                
            await test.save()

            return res.status(200).json({message: "Тест успешно создан!", data: {test}})
        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ошибка сервера'})
        }
    }
    public async get_my_tests(req: Request, res: Response) {
        try {
            const user = req.user!;

            if(user.role !== 'teacher') return res.status(403).json({message: "Тесты может просматривать только учитель!"})

            const tests = await Test.find({userId: user.userId})
            if(!tests) return res.status(404).json({message: "Вы не создавали тесты!"})

            return res.status(200).json({message: "Ваши тесты успешно найдены!", data: {tests}})
        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ошибка сервера'})
        }
    }
    public async get_test(req: Request, res: Response) {
        try {
            const id = req.params.id;

            const test = await Test.findById(id);
            if(!test) return res.status(404).json({message: "Такого теста не существует!"})

            return res.status(200).json({message: "Тест успешно найден", data: {test}})
        } catch (error) {    
            console.error(error);
            res.status(500).json({message: 'Ошибка сервера'})
        }
    }
    public async delete_test(req: Request, res: Response) {
        try {
            const id = req.params.id;

            const test = await Test.findById(id);
            if(!test) return res.status(404).json({message: "Тест с таким ID не найден"})

            await Test.deleteOne({_id: id});

            return res.status(200).json({message: "Тест успешно удалён", data: {test}})
        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ошибка сервера'})
        }
    }
}

export default TestsController;