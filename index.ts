interface TodoItem {
  id: number;
  taskTitle: string;
  completed: boolean;
  dueDate: Date;
}

class TodoList {
  private todos: TodoItem[] = [];
  private nextId: number = 1;

  addTodo(taskTitle: string, dueDate: Date): void {
    const newTodo: TodoItem = {
      id: this.nextId,
      taskTitle,
      completed: false,
      dueDate,
    };

    this.todos.push(newTodo);
    this.nextId++;
  }

  completeTodo(id: number): void {
    const todo = this.todos.find((item) => item.id === id);

    if (!todo) {
      throw new Error(`Todo with id ${id} not found.`);
    }
    todo.completed = true;
  }

  removeTodo(id: number): void {
    const index = this.todos.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Todo with id ${id} not found.`);
    }
    this.todos.splice(index, 1);
  }

  // return all todos
  listTodos(): TodoItem[] {
    return this.todos;
  }

  // Filter by completed todos
  filterCompleted(): TodoItem[] {
    return this.todos.filter((item) => item.completed);
  }

  // Filter by pending todos
  filterPending(): TodoItem[] {
    return this.todos.filter((item) => !item.completed);
  }

  // update a todo's task description
  updateTodo(id: number, newTaskTitle: string): void {
    const todo = this.todos.find((item) => item.id === id);

    if (!todo) {
      throw new Error(`Todo with id ${id} not found.`);
    }

    todo.taskTitle = newTaskTitle;
  }

  // remove all completed todos that are past their due date
  removeComplete(): void {
    this.todos = this.todos.filter((item) => !item.completed);
  }

  clearCompleted(): void {
    this.todos = this.todos.filter((item) => !item.completed);
  }
}

// Example usage
const myTodoList = new TodoList();

myTodoList.addTodo("Buy groceries", new Date("2024-07-01"));
myTodoList.addTodo("Finish TypeScript project", new Date("2024-07-05"));
myTodoList.addTodo("Go to the gym", new Date("2026-05-16"));

console.log("All Todos:", myTodoList.listTodos());

myTodoList.completeTodo(2);
console.log("Completed Todos:", myTodoList.filterCompleted());
console.log("Pending Todos:", myTodoList.filterPending());

myTodoList.updateTodo(3, "Go to the gym and swim");
console.log("Updated Todos:", myTodoList.listTodos());

myTodoList.clearCompleted();
console.log("Todos after clearing completed:", myTodoList.listTodos());

myTodoList.removeTodo(1);
console.log("Todos after removal:", myTodoList.listTodos());
