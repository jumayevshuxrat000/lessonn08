import React from "react";
import Card from "./card";
import { useTodos } from "./useTodos";

const Todo = () => {
  const {
    namRef,
    todos,
    query,
    active,
    submit,
    deleteTodo,
    toggleTodo,
    editTodo,
    setQuery,
    total,
    doneCount,
    percent,
  } = useTodos();

  return (
    <div className="w-[60%] relative m-auto mt-10 p-5 border border-black rounded">
      <div className="mb-4 flex gap-3">
        <input
          ref={namRef}
          type="text"
          placeholder="New todo yoki edit uchun yozing..."
          className="flex-1 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5"
        />
        <button
          form="todo-form"
          type="submit"
          className="text-white bg-black hover:bg-gray-500 px-4 py-2 rounded"
        >
          {active ? "Edit" : "Submit"}
        </button>
      </div>

      <form id="todo-form" onSubmit={submit} />

      <div className="mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full bg-white border border-gray-300 p-2 rounded"
        />
      </div>

      <div className="mb-4">
        <div className="text-sm mb-1">
          Progress: {doneCount}/{total} ({percent}%)
        </div>
        <div className="w-full h-4 bg-gray-200 rounded overflow-hidden">
          <div
            style={{ width: `${percent}%` }}
            className="h-full bg-green-500 transition-all"
          />
        </div>
      </div>

      <div className="mt-6">
        {todos.length === 0 ? (
          <p className="text-gray-500">Vazifalar kiritilmagan</p>
        ) : (
          todos.map((item) => (
            <Card
              key={item.id}
              {...item}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
              toggleTodo={() => toggleTodo(item.id, item.done)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;
