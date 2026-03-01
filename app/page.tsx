import { TodoList } from "./components/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 py-12 dark:bg-neutral-900">
      <div className="mx-auto max-w-2xl px-4">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            My First Todo App
          </h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Add tasks, mark them done, or remove them. They’re saved in your
            browser.
          </p>
        </header>
        <div className="flex justify-center">
          <TodoList />
        </div>
      </div>
    </div>
  );
}
