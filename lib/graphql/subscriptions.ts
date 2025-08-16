import { gql } from '@apollo/client'

export const MESSAGE_SUBSCRIPTION = gql`
  subscription OnMessageAdded($chatId: uuid!) {
    messages(
      where: { chat_id: { _eq: $chatId } }
      order_by: { created_at: desc }
      limit: 1
    ) {
      id
      content
      role
      created_at
      chat_id
    }
  }
`

export const CHAT_SUBSCRIPTION = gql`
  subscription OnChatUpdated {
    chats(order_by: { updated_at: desc }) {
      id
      title
      created_at
      updated_at
      messages_aggregate {
        aggregate {
          count
        }
      }
    }
  }
`
