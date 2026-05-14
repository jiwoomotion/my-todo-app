import { getTodos } from './actions'
import AddTodoForm from '@/components/AddTodoForm'
import TodoList from '@/components/TodoList'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const todos = await getTodos()

  const total = todos.length
  const completed = todos.filter((t) => t.is_complete).length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-12">
      <div className="max-w-lg mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">My Todos</h1>
          {total > 0 && (
            <p className="text-sm text-gray-500">
              {completed}/{total} 완료
            </p>
          )}
        </header>

        <AddTodoForm />
        <TodoList todos={todos} />
      </div>
    </main>
  )
}
