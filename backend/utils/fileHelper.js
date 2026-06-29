const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/todos.json");

// Read todos
function readTodos() {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Write todos
function writeTodos(todos) {
    fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

module.exports = {
    readTodos,
    writeTodos
};