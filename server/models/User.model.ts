import { model, Schema } from "mongoose";

const User = new Schema({
    email: {type: String, required: true},
    password: {type: String, required: true},
    fullname: {type: String, required: true},
    role: {type: String, required: true},
    subjects: {type: Array, required: false}
})

export default model("User", User)