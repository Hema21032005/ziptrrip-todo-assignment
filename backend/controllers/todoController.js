const { readTodos, writeTodos } = require("../utils/fileHelper");

// Get all todos
const getAllTodos = (req, res) => {
    const todos = readTodos();
    res.json(todos);
};

// Get todo by ID
const getTodoById = (req, res) => {
    const todos = readTodos();
    const todo = todos.find(t => t.id === Number(req.params.id));

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
};

// Add new todo
const createTodo = (req, res) => {
    const todos = readTodos();

    const newTodo = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || "Pending",
        priority: req.body.priority || "Medium",
        dueDate: req.body.dueDate || "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json(newTodo);
};

// Update todo
const updateTodo = (req, res) => {
    const todos = readTodos();

    const index = todos.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    todos[index] = {
        ...todos[index],
        ...req.body,
        updatedAt: new Date().toISOString()
    };

    writeTodos(todos);

    res.json(todos[index]);
};

// Delete todo
const deleteTodo = (req, res) => {
    const todos = readTodos();

    const updatedTodos = todos.filter(
        t => t.id !== Number(req.params.id)
    );

    writeTodos(updatedTodos);

    res.json({ message: "Todo deleted successfully" });
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};