'use client'

import { useState } from 'react'
import { useAuthenticationStatus, useSignOut } from '@nhost/react'
import ChatList from './chat/ChatList'
import ChatView from './chat/ChatView'
import NewChatModal from './chat/NewChatModal'
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'

export default function Dashboard() {
  const [selectedChatId, setSelectedChatId] = useState<string>()
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false)
  const { isAuthenticated, user } = useAuthenticationStatus()
  const { signOut } = useSignOut()

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId)
  }

  const handleNewChat = () => {
    setIsNewChatModalOpen(true)
  }

  const handleChatCreated = (chatId: string) => {
    setSelectedChatId(chatId)
  }

  const handleBackToChats = () => {
    setSelectedChatId(undefined)
  }

  const handleSignOut = async () => {
    await signOut()
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="h-screen flex">
      {/* Sidebar */}
      <div className="w-80 flex flex-col">
        {/* User Info */}
        <div className="p-4 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.email?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.email}
                </p>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Sign out"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Chat List */}
        <ChatList
          selectedChatId={selectedChatId}
          onChatSelect={handleChatSelect}
          onNewChat={handleNewChat}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {selectedChatId ? (
          <ChatView chatId={selectedChatId} onBack={handleBackToChats} />
        ) : (
          <div className="flex-1 bg-gray-50 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="h-16 w-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium mb-2">Welcome to Super Post Chatbot</h3>
              <p className="text-sm">Select a chat or create a new one to start chatting!</p>
            </div>
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      <NewChatModal
        isOpen={isNewChatModalOpen}
        onClose={() => setIsNewChatModalOpen(false)}
        onChatCreated={handleChatCreated}
      />
    </div>
  )
}
