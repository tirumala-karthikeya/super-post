export interface Chat {
  id: string
  title: string
  created_at: string
  updated_at: string
  messages_aggregate?: {
    aggregate: {
      count: number
    }
  }
}

export interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  created_at: string
  chat_id: string
}

export interface User {
  id: string
  email: string
  displayName?: string
}

export interface SendMessageResponse {
  success: boolean
  response?: string
  error?: string
}

export interface CreateChatInput {
  title: string
}

export interface CreateMessageInput {
  content: string
  chatId: string
  role: 'user' | 'assistant'
}
