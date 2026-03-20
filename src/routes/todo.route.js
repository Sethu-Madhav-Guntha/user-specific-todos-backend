import {Router} from "express";
import { createTodo, deleteTodo, getUserTodos, updateTodo } from "../controllers/todo.controller.js";

const router = Router();

router.get("/", getUserTodos);
router.post("/", createTodo);
router.put("/:todoId", updateTodo);
router.delete("/:todoId", deleteTodo);

export default router;