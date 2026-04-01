// todo app with add, remove, and list functions

// function to add a todo item
function addTodo(todoList, item) {
  todoList.push(item);
  console.log(`Added: ${item}`);
}

// function to remove a todo item
function removeTodo(todoList, item) {
  const index = todoList.indexOf(item);
  if (index > -1) {
    todoList.splice(index, 1);
    console.log(`Removed: ${item}`);
  } else {
    console.log(`Item not found: ${item}`);
  }
}