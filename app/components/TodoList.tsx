"use client";

import { useState, useEffect } from "react";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "practice-todos";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function add() {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
    setInput("");
  }

  function toggle(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function remove(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="What do you need to do?"
          className="flex-1 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-400"
        />
        <button
          type="button"
          onClick={add}
          className="rounded-lg bg-emerald-600 px-4 py-2.5 font-medium text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {todos.length === 0 && (
          <li className="rounded-lg border border-dashed border-neutral-300 py-8 text-center text-neutral-500 dark:border-neutral-600 dark:text-neutral-400">
            No tasks yet. Add one above.
          </li>
        )}
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <button
              type="button"
              onClick={() => toggle(todo.id)}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-neutral-400 transition hover:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-neutral-500"
              aria-label={todo.done ? "Mark not done" : "Mark done"}
            >
              {todo.done && (
                <span className="text-emerald-600 dark:text-emerald-400">✓</span>
              )}
            </button>
            <span
              className={
                todo.done
                  ? "flex-1 text-neutral-500 line-through dark:text-neutral-400"
                  : "flex-1 text-neutral-900 dark:text-neutral-100"
              }
            >
              {todo.text}
            </span>
            <button
              type="button"
              onClick={() => remove(todo.id)}
              className="rounded px-2 py-1 text-sm text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              aria-label="Remove task"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
