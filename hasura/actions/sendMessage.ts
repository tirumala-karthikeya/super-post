{
  "name": "sendMessage",
  "definition": {
    "kind": "synchronous",
    "handler": "{{N8N_WEBHOOK_URL}}",
    "forward_client_headers": true,
    "headers": [
      {
        "name": "Content-Type",
        "value": "application/json"
      }
    ]
  },
  "permissions": [
    {
      "role": "user",
      "definition": {
        "check": {
          "chat_id": {
            "_eq": "$chat_id"
          },
          "user_id": {
            "_eq": "X-Hasura-User-Id"
          }
        }
      }
    }
  ],
  "type": "mutation",
  "arguments": [
    {
      "name": "chatId",
      "type": "uuid!"
    },
    {
      "name": "message",
      "type": "String!"
    }
  ],
  "output_type": "SendMessageOutput"
}

-- Custom type definition for the action output
CREATE TYPE "SendMessageOutput" AS (
  "success" boolean,
  "response" text,
  "error" text
);
