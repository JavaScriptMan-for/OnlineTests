import { model, Schema } from "mongoose";

const RefreshTokens = new Schema({
    token: {type: String, require: true},
    userId: {type: String, require: true},
    createdAt: {type: Date, require: true},
    expiresAt: {type: Date, require: true}
})

export default model('RefreshTokens', RefreshTokens)