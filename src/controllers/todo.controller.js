import { fetchUserTodosService, addNewTodoService, editTodoService, removeTodoService } from "../services/todo.service.js";

export const getUserTodos = async (req, res) => {
    const { user } = req;
    const userTodos = await fetchUserTodosService(user.username);
    if (!userTodos.success) {
        return res.status(404).json({ ...userTodos })
    }
    return res.status(200).json({ ...userTodos })
}

export const createTodo = async (req, res) => {
    const { user } = req;
    const { todo } = req.body;
    const newTodo = await addNewTodoService(todo, user.username);
    if (!newTodo.success) {
        return res.status(404).json({ ...newTodo });
    }
    // const userTodos = await getUserTodos(req);
    return res.status(201).json({ ...newTodo });
}

export const updateTodo = async (req, res) => {
    const { user } = req;
    const todoId = req.params.todoId;
    const { todo } = req.body;
    const editedTodo = await editTodoService(todoId, todo);
    if (!editedTodo.success) {
        return res.status(404).json({ ...editedTodo });
    }
    return res.status(200).json({ ...editedTodo })
}

export const deleteTodo = async (req, res) => {
    const { user } = req;
    const todoId = req.params.todoId;
    const removedTodo = await removeTodoService(todoId);
    if (!removedTodo.success) {
        return res.status(404).json({ ...removedTodo });
    }
    return res.status(204).json({ ...removedTodo });
}