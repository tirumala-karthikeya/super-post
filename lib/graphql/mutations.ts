import { gql } from '@apollo/client'

export const CREATE_CHAT = gql`
  mutation CreateChat($title: String!) {
    insert_chats_one(object: { title: $title }) {
      id
      title
      created_at
      updated_at
    }
  }
`

export const CREATE_MESSAGE = gql`
  mutation CreateMessage($content: String!, $chatId: uuid!, $role: String!) {
    insert_messages_one(object: { content: $content, chat_id: $chatId, role: $role }) {
      id
      content
      role
      created_at
      chat_id
    }
  }
`

export const UPDATE_CHAT = gql`
  mutation UpdateChat($id: uuid!, $title: String!) {
    update_chats_by_pk(pk_columns: { id: $id }, _set: { title: $title }) {
      id
      title
      updated_at
    }
  }
`

export const SEND_MESSAGE_ACTION = gql`
  mutation SendMessageAction($chatId: uuid!, $message: String!) {
    sendMessage(chatId: $chatId, message: $message) {
      success
      response
      error
    }
  }
`
