// app/page.tsx
import {
  addTodo,
  getTodos,
  deleteTodo,
  editTodo,
} from "./actions";

export default async function Home() {
  const todos = await getTodos();

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-5">Todo List</h1>
      <form action={addTodo} className="flex gap-2 mb-5">
        <input
          type="text"
          name="title"
          placeholder="Todo name"
          className="border p-2"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>
      {todos.map((todo: any) => (
        <div
          key={todo.id}
          className="border p-3 rounded mb-3 flex justify-between items-center"
        >
          <p>{todo.title}</p>

          <div className="flex gap-2">
            <form action={deleteTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <button className="bg-red-500 text-white px-3 py-1 rounded">
                Delete
              </button>
            </form>

            <form action={editTodo} className="flex gap-2">
              <input type="hidden" name="id" value={todo.id} />

              <input
                type="text"
                name="newTitle"
                placeholder="New title"
                className="border px-2"
              />

              <button className="bg-green-500 text-white px-3 py-1 rounded">
                Edit
              </button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}