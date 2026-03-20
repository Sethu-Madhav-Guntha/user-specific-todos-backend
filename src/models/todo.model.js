import { model, Schema } from "mongoose";

const todoSchema = new Schema({
    todo: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    }
})

export default model("todo", todoSchema);