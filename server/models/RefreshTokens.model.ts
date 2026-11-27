import { model, Schema, Types } from "mongoose";

const RefreshTokens = new Schema({
    token: {type: String, required: true},
    userId: {type: Types.ObjectId, required: true},
    createdAt: {type: Date, required: true},
    expiresAt: {type: Date, required: true}
})

export default model('RefreshTokens', RefreshTokens)