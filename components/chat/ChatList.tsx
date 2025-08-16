'use client'

import { useQuery, useSubscription } from '@apollo/client'
import { GET_CHATS } from '../../lib/graphql/queries'
import { CHAT_SUBSCRIPTION } from '../../lib/graphql/subscriptions'
import { Chat } from '../../types'
import { PlusIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline'
import { formatDistanceToNow } from 'date-fns'

interface ChatListProps {
  selectedChatId?: string
  onChatSelect: (chatId: string) => void
  onNewChat: () => void
}

export default function ChatList({ selectedChatId, onChatSelect, onNewChat }: ChatListProps) {
  const { data, loading, error } = useQuery(GET_CHATS)
  
  // Subscribe to chat updates
  useSubscription(CHAT_SUBSCRIPTION)

  if (loading) {
    return (
      <div className="flex-1 bg-white border-r border-gray-200">
        <div className="p-4">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex-1 bg-white border-r border-gray-200">
        <div className="p-4">
          <div className="text-red-600 text-center">
            Error loading chats: {error.message}
          </div>
        </div>
      </div>
    )
  }

  const chats = data?.chats || []

  return (
    <div className="flex-1 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Chats</h2>
          <button
            onClick={onNewChat}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <ChatBubbleLeftIcon className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>No chats yet</p>
            <p className="text-sm">Start a new conversation!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {chats.map((chat: Chat) => (
              <button
                key={chat.id}
                onClick={() => onChatSelect(chat.id)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                  selectedChatId === chat.id ? 'bg-primary-50 border-r-2 border-primary-500' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {chat.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {chat.messages_aggregate?.aggregate?.count || 0} messages
                    </p>
                  </div>
                  <div className="text-xs text-gray-400 ml-2">
                    {formatDistanceToNow(new Date(chat.updated_at), { addSuffix: true })}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
