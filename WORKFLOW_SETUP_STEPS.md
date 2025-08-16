# n8n Workflow Setup - Step by Step

## 🎯 **What You're Setting Up**

The workflow automatically:
1. **Receives** chat messages from your app
2. **Sends** them to OpenRouter AI (GPT-3.5-turbo)
3. **Saves** AI responses to your database
4. **Returns** responses to your app

## 📋 **Prerequisites**

Before starting, make sure you have:
- ✅ n8n account (n8n.cloud or self-hosted)
- ✅ OpenRouter API key: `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`
- ✅ Hasura admin secret (get from Hasura Console)

## 🚀 **Step 1: Access n8n**

### **Option A: n8n.cloud (Recommended)**
1. Go to [n8n.cloud](https://n8n.cloud)
2. Sign up/login to your account
3. Open your workspace

### **Option B: Self-hosted**
1. Go to `http://localhost:5678`
2. Login to your n8n instance

## 🚀 **Step 2: Import the Workflow**

1. **Click "Import from file"** (top right)
2. **Select the file**: `n8n/workflow.json` from your project
3. **Click "Import"**
4. The workflow will appear in your workflows list

## 🚀 **Step 3: Configure Environment Variables**

1. **Go to Settings** → **Environment Variables**
2. **Add these variables**:

```
OPENROUTER_API_KEY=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
HASURA_GRAPHQL_URL=https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

**Replace `your-hasura-admin-secret`** with your actual Hasura admin secret.

## 🚀 **Step 4: Activate the Workflow**

1. **Open the imported workflow**
2. **Click the "Activate" toggle** (top right corner)
3. **Wait for activation** (should turn green)

## 🚀 **Step 5: Get Your Webhook URL**

1. **Click on the "Webhook" node** (first node)
2. **Copy the webhook URL** displayed in the node
3. **It will look like**: `https://your-workspace.n8n.cloud/webhook/chatbot`

## 🔧 **Step 6: Update Your Environment**

Update your `.env.local` file:

```env
# Replace this line:
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# With your actual webhook URL:
N8N_WEBHOOK_URL=https://your-workspace.n8n.cloud/webhook/chatbot
```

## 🎯 **How the Workflow Works**

### **Flow Diagram:**
```
Webhook → Validate User → Validate Input → OpenRouter API → Save Response → Success Response
   ↓           ↓              ↓              ↓              ↓              ↓
Receive    Check Auth    Check Input    Get AI Response   Save to DB    Return Result
Request    Headers       Parameters     from OpenRouter   via Hasura    to App
```

### **What Each Node Does:**

1. **Webhook Node**
   - Receives POST requests from Hasura
   - Path: `/chatbot`
   - Forwards all headers and body

2. **Validate User Node**
   - Checks if `x-hasura-user-id` header exists
   - Ensures user is authenticated
   - If not: returns "User not authenticated" error

3. **Validate Input Node**
   - Checks if `chatId` and `message` are provided
   - Validates required parameters
   - If missing: returns "Invalid input parameters" error

4. **OpenRouter API Node**
   - Sends message to GPT-3.5-turbo
   - Uses your OpenRouter API key
   - Gets AI response

5. **Save Response Node**
   - Saves AI response to your database
   - Uses Hasura GraphQL mutation
   - Inserts message with role "assistant"

6. **Success Response Node**
   - Returns success response to Hasura
   - Includes AI response text
   - Format: `{"data": {"sendMessage": {"success": true, "response": "...", "error": null}}}`

## 🔍 **Troubleshooting**

### **Workflow won't activate:**
- Check all environment variables are set
- Ensure OpenRouter API key is valid
- Verify Hasura URLs are correct

### **Webhook URL not showing:**
- Make sure workflow is activated
- Check webhook node configuration
- Refresh the page

### **Environment variables not working:**
- Restart the workflow after adding variables
- Check variable names match exactly
- Ensure no extra spaces in values

### **OpenRouter API errors:**
- Verify API key is correct
- Check if you have credits in OpenRouter
- Ensure the API key starts with `sk-or-v1-`

## 📊 **Test the Workflow**

1. **Send a test request** to your webhook URL:
```bash
curl -X POST https://your-workspace.n8n.cloud/webhook/chatbot \
  -H "Content-Type: application/json" \
  -H "x-hasura-user-id: test-user" \
  -d '{"input": {"chatId": "test-chat", "message": "Hello AI!"}}'
```

2. **Check the execution** in n8n dashboard
3. **Verify the response** is returned correctly

## 🎯 **Next Steps**

After getting your webhook URL:
1. **Update `.env.local`** with the webhook URL
2. **Set up Hasura Action** pointing to this webhook
3. **Test the complete flow** in your app

---

**Need help?** Check the main setup checklist or create an issue.
