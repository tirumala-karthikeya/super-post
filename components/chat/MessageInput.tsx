'use client'

import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { CREATE_MESSAGE, SEND_MESSAGE_ACTION } from '../../lib/graphql/mutations'
import { PaperAirplaneIcon } from '@heroicons/react/24/outline'

interface MessageInputProps {
  chatId: string
  onMessageSent?: () => void
}

export default function MessageInput({ chatId, onMessageSent }: MessageInputProps) {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  const [createMessage] = useMutation(CREATE_MESSAGE)
  const [sendMessageAction] = useMutation(SEND_MESSAGE_ACTION)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!message.trim() || isSending) return

    setIsSending(true)

    try {
      // Save user message to database
      await createMessage({
        variables: {
          content: message.trim(),
          chatId,
          role: 'user',
        },
      })

      // Call the Hasura Action to trigger chatbot
      const { data } = await sendMessageAction({
        variables: {
          chatId,
          message: message.trim(),
        },
      })

      if (data?.sendMessage?.success && data?.sendMessage?.response) {
        // Save chatbot response to database
        await createMessage({
          variables: {
            content: data.sendMessage.response,
            chatId,
            role: 'assistant',
          },
        })
      }

      setMessage('')
      onMessageSent?.()
    } catch (error) {
      console.error('Error sending message:', error)
      // You might want to show an error toast here
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <form onSubmit={handleSubmit} className="flex space-x-4">
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={1}
            disabled={isSending}
          />
        </div>
        <button
          type="submit"
          disabled={!message.trim() || isSending}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSending ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <PaperAirplaneIcon className="h-5 w-5" />
          )}
        </button>
      </form>
    </div>
  )
}
