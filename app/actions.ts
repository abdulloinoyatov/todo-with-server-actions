"use server";

let todos = [{ id: 1, title: "Learn Next.js" }];

export async function getTodos() {
  return todos;
}

export async function addTodo(formData: FormData) {
  const title = formData.get("title") as string;

  todos.push({
    id: Date.now(),
    title,
  });   
}

export async function deleteTodo(formData: FormData) {
  const id = Number(formData.get("id"));

  todos = todos.filter((todo) => todo.id !== id);
}

export async function editTodo(formData: FormData) {
  const id = Number(formData.get("id"));
  const newTitle = formData.get("newTitle") as string;

  todos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, title: newTitle }
      : todo
  );
}