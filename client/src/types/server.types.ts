export interface ServerData<T> {
    message: string,
    data: T
}

//auth
export interface IUser {
    email: string,
    password: string,
    fullname: string,
    role: 'teacher' | 'student',
    subjects?: string[]
}

export type LoginData = Pick<IUser, 'email' | 'password'>

export interface ReturnedAuthData {
    token: string,
    user: IUser
}

//tests

export type QuestionType = 'variant_one' | 'variants_many' | 'comparison' | 'written' | 'extended'

export class Question {
    public name: string;
    public quest_id: number;
    public type_question: QuestionType;

    constructor(name: string, quest_id: number, type_question: QuestionType) {
        this.name = name;
        this.quest_id = quest_id;
        this.type_question = type_question;
    }
}

export class VariantOne extends Question {
    public override type_question = 'variant_one' as const;
    public isImage: boolean = false;
    public variants: string[];
    public true_variant: number;

    constructor(quest_id: number, name: string, variants: string[], true_variant: number, isImage?: boolean) {
        super(name, quest_id, 'variant_one');
        this.variants = variants;
        this.true_variant = true_variant;
        this.isImage = isImage || false;
    }
}

export class VariantsMany extends Question {
    public override type_question = 'variants_many' as const;
    public isImage: boolean = false;
    public variants: string[];
    public true_variants: number[];

    constructor(quest_id: number, name: string, variants: string[], true_variants: number[]) {
        super(name, quest_id, 'variants_many');
        this.variants = variants;
        this.true_variants = true_variants;
    }
}

type ComparisonTrueVariants = [number, number]
type ComparisonRow = {
    title_row: string,
    variants: string[],
    isImage?: boolean,
}

export class Comparison extends Question {
    public override type_question = 'comparison' as const;
    public isImage1: boolean = false;
    public isImage2: boolean = false;

    public title_first_row: string;
    public title_second_row: string;

    public first_row: string[];
    public second_row: string[];

    public true_variants: ComparisonTrueVariants[];

    constructor(quest_id: number, name: string, params1: ComparisonRow, params2: ComparisonRow, true_variants: ComparisonTrueVariants[]) {
        super(name, quest_id, 'comparison');
        this.title_first_row = params1.title_row;
        this.title_second_row = params2.title_row;

        this.first_row = params1.variants;
        this.second_row = params2.variants;

        this.true_variants = true_variants;

        this.isImage1 = params1.isImage || false;
        this.isImage2 = params2.isImage || false;
    }
}

export class Written extends Question {
    public override type_question = 'written' as const;
    public answer: string;
    public true_answer: string;

    constructor(quest_id: number, name: string, answer: string, true_answer: string) {
        super(name, quest_id, 'written');
        this.answer = answer;
        this.true_answer = true_answer;
    }
}

export class Extended extends Question {
    public override type_question = 'extended' as const;
    public text: string;

    constructor(quest_id: number, name: string, text: string) {
        super(name, quest_id, 'extended');
        this.text = text;
    }
}

export type IQuestion = (VariantOne | VariantsMany | Comparison | Written | Extended)[]

export interface ITest {
    _id: string,
    userId: string,
    name: string,
    description?: string,
    maxPoints: number,
    questions: IQuestion,
    file?: File
}


