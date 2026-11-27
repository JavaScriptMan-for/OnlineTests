import { model, Schema } from "mongoose";

const User = new Schema({
    email: {type: String, require: true},
    password: {type: String, require: true},
    fullname: {type: String, require: true},
    role: {type: String, require: true},
    subjects: {type: Array, require: false}
})

export default model("User", User)