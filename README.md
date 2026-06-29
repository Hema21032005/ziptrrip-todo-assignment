# TaskFlow Todo Management System

## Project Overview

TaskFlow Todo Management System is a full-stack Todo application developed using React.js, Node.js, and Express.js. It allows users to create, view, update, delete, search, and filter todos. The application stores todo data in a JSON file and provides RESTful CRUD APIs.

---

## Features

* Create a new todo
* View all todos
* View a single todo using Query Parameter (id)
* Update/Edit existing todo
* Delete todo
* Search todos
* Filter todos by status
* Responsive user interface
* RESTful CRUD APIs
* JSON file-based storage

---

## Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* CSS

### Backend

* Node.js
* Express.js
* CORS

### Storage

* JSON File (todos.json)

---

## Project Structure

```
ziptrrip-todo-assignment
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── utils
│   ├── data
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── styles
│   ├── App.jsx
│   └── package.json
│
└── README.md
```

---

## Installation

### Backend

```
cd backend
npm install
node server.js
```

Backend runs on:

```
http://localhost:5000
```

---

### Frontend

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## REST API Endpoints

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| GET    | /api/todos     | Get all todos  |
| GET    | /api/todos/:id | Get todo by ID |
| POST   | /api/todos     | Create todo    |
| PUT    | /api/todos/:id | Update todo    |
| DELETE | /api/todos/:id | Delete todo    |

---

## Functionalities

* Add Todo
* View Todo List
* View Todo Details
* Edit Todo
* Delete Todo
* Search Todo
* Filter Todo

---

## Author

Developed as part of the Ziptrrip Developer Assignment.
