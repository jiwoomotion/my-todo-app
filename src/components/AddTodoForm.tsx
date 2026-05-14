'use client'

import { useRef, useTransition } from 'react'
import { addTodo } from '@/app/actions'

export default function AddTodoForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await addTodo(formData)
      formRef.current?.reset()
    })
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex gap-2 mb-8">
      <input
        name="title"
        type="text"
        placeholder="새 할 일을 입력하세요..."
        required
        disabled={isPending}
        className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400 disabled:opacity-50 transition"
      />
      <button
        type="submit"
        disabled={isPending}
        className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-xl shadow-sm hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition"
      >
        {isPending ? '추가 중...' : '추가'}
      </button>
    </form>
  )
}
