'use client'

import { useQuery } from '@apollo/client'
import { GET_CHAT } from '../../lib/graphql/queries'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

interface ChatViewProps {
  chatId: string
  onBack: () => void
}

export default function ChatView({ chatId, onBack }: ChatViewProps) {
  const { data: chatData, loading } = useQuery(GET_CHAT, {
    variables: { chatId },
  })

  const chat = chatData?.chats_by_pk

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center p-4 border-b border-gray-200">
        <button
          onClick={onBack}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors mr-3"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div className="flex-1">
          {loading ? (
            <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
          ) : (
            <h2 className="text-lg font-semibold text-gray-900">
              {chat?.title || 'Chat'}
            </h2>
          )}
        </div>
      </div>

      {/* Messages */}
      <MessageList chatId={chatId} />

      {/* Input */}
      <MessageInput chatId={chatId} />
    </div>
  )
}
