# Hasura Action Setup Guide

## 🎯 **What You're Setting Up**

A Hasura Action that connects your app to the n8n workflow for AI chat responses.

## 🚀 **Step-by-Step Setup**

### **Step 1: Access Hasura Console**

1. Go to: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run/console
2. Login with your credentials

### **Step 2: Create Action**

1. **Go to Actions** (in the left sidebar)
2. **Click "Create"** → **"Action"**

### **Step 3: Configure Action Definition**

**Action Definition:**
```graphql
type Mutation {
  sendMessage(chatId: uuid!, message: String!): SendMessageOutput
}
```

### **Step 4: Configure Custom Types**

**Custom Types:**
```graphql
type SendMessageOutput {
  success: Boolean!
  response: String
  error: String
}
```

### **Step 5: Configure Webhook**

**Webhook Configuration:**
- **Action Type**: Webhook
- **Webhook URL**: `https://karthikeya2k04.app.n8n.cloud/webhook-test/chatbot`
- **HTTP Method**: POST
- **Forward client headers**: ✅ **Enable this**
- **Headers**: Leave empty (will forward automatically)

### **Step 6: Configure Permissions**

**Permissions:**
- **Role**: `user`
- **Check**: 
```json
{
  "chat_id": {
    "_eq": "$chat_id"
  },
  "user_id": {
    "_eq": "X-Hasura-User-Id"
  }
}
```

### **Step 7: Save Action**

1. **Click "Create Action"**
2. **Verify** the action appears in your Actions list

## 🎯 **What This Action Does**

When your app calls `sendMessage(chatId, message)`:

1. **Hasura validates** the user owns the chat
2. **Forwards request** to your n8n webhook
3. **n8n processes** with OpenRouter AI
4. **Response returns** to your app

## 🔍 **Test the Action**

### **Test in Hasura Console:**

1. Go to **API Explorer**
2. Run this mutation:
```graphql
mutation TestSendMessage {
  sendMessage(chatId: "your-chat-id", message: "Hello AI!") {
    success
    response
    error
  }
}
```

### **Expected Response:**
```json
{
  "data": {
    "sendMessage": {
      "success": true,
      "response": "Hello! How can I help you today?",
      "error": null
    }
  }
}
```

## 🔧 **Troubleshooting**

### **Action not working:**
- Check webhook URL is correct
- Ensure "Forward client headers" is enabled
- Verify n8n workflow is active

### **Permission errors:**
- Check user is authenticated
- Verify user owns the chat
- Check RLS policies are configured

### **Webhook errors:**
- Check n8n workflow is running
- Verify environment variables in n8n
- Check OpenRouter API key is valid

## 📊 **Next Steps**

After setting up the action:
1. **Test the complete flow** in your app
2. **Create a chat** and send a message
3. **Verify AI responses** are working

---

**Need help?** Check the main setup checklist or create an issue.
