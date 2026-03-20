import todoModel from "../models/todo.model.js"

export const fetchUserTodosService = async (username) => {
    const userTodos = await todoModel.find({ username });
    if (!userTodos) {
        return {
            success: false,
            message: "Can't fetch User Todos."
        }
    }
    return {
        success: true,
        userTodos,
        message: "User Todos Fetched Successfully."
    }
}

export const addNewTodoService = async (todo, username) => {
    const addedTodo = await todoModel.create({ todo, username });
    if (!addedTodo) {
        return {
            success: false,
            message: "Adding Todo Failed."
        }
    }
    return {
        success: true,
        message: "Todo Added Successfully.",
        addedTodo
    }
}

export const editTodoService = async (todoId, todoItem) => {
    const updatedTodo = await todoModel.findByIdAndUpdate(todoId, { todo: todoItem }, { new: true });
    if (!updatedTodo) {
        return {
            success: false,
            message: `Can't Update Todo by Id: ${todoId}`
        }
    }
    return {
        success: true,
        message: "Todo Updated Successfully.",
        updatedTodo
    }
}

export const removeTodoService = async (todoId) => {
    const deletedTodo = await todoModel.findByIdAndDelete(todoId);
    if (!deletedTodo) {
        return {
            success: false,
            message: `Can't Delete Todo by Id: ${todoId}.`
        }
    }
    return {
        success: true,
        message: "Todo Deleted Successfully."
    }
}