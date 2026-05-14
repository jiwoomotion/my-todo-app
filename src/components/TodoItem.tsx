'use client'

import { useState, useTransition } from 'react'
import { toggleTodo, deleteTodo, updateTodoTitle } from '@/app/actions'
import type { Todo } from '@/types/database'

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.title)
  const [isPending, startTransition] = useTransition()

  function handleToggle() {
    startTransition(() => toggleTodo(todo.id, todo.is_complete))
  }

  function handleDelete() {
    startTransition(() => deleteTodo(todo.id))
  }

  function handleEditSubmit() {
    if (editValue.trim() === todo.title) {
      setIsEditing(false)
      return
    }
    startTransition(async () => {
      await updateTodoTitle(todo.id, editValue)
      setIsEditing(false)
    })
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleEditSubmit()
    if (e.key === 'Escape') {
      setEditValue(todo.title)
      setIsEditing(false)
    }
  }

  return (
    <li className={`flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-opacity ${isPending ? 'opacity-50' : ''}`}>
      <button
        onClick={handleToggle}
        disabled={isPending}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.is_complete
            ? 'bg-blue-600 border-blue-600'
            : 'border-gray-300 hover:border-blue-400'
        }`}
        aria-label={todo.is_complete ? '완료 취소' : '완료 표시'}
      >
        {todo.is_complete && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          autoFocus
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-0.5 text-sm border border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <span
          onDoubleClick={() => !todo.is_complete && setIsEditing(true)}
          className={`flex-1 text-sm select-none ${
            todo.is_complete ? 'line-through text-gray-400' : 'text-gray-700 cursor-pointer'
          }`}
          title={todo.is_complete ? '' : '더블클릭으로 수정'}
        >
          {todo.title}
        </span>
      )}

      <button
        onClick={handleDelete}
        disabled={isPending}
        className="flex-shrink-0 p-1 text-gray-300 hover:text-red-500 transition-colors rounded-lg"
        aria-label="삭제"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </li>
  )
}
