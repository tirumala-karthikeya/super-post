# n8n Setup Guide - Get Your Webhook URL

## 🎯 **What You'll Get**
After setting up n8n, you'll get a webhook URL like:
`https://your-workspace.n8n.cloud/webhook/chatbot`

## 🚀 **Step-by-Step Setup**

### **Step 1: Create n8n Account**

#### **Option A: n8n.cloud (Recommended)**
1. Go to [n8n.cloud](https://n8n.cloud)
2. Click "Get Started Free"
3. Sign up with your email
4. Create a new workspace
5. Wait for workspace to be ready

#### **Option B: Self-hosted n8n**
```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```
Then go to `http://localhost:5678`

### **Step 2: Import the Workflow**

1. In your n8n dashboard, click **Import from file**
2. Select the `n8n/workflow.json` file from your project
3. Click **Import**
4. The workflow will appear in your workflows list

### **Step 3: Configure Environment Variables**

In your n8n instance, go to **Settings** → **Environment Variables** and add:

```
OPENROUTER_API_KEY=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
HASURA_GRAPHQL_URL=https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

### **Step 4: Activate the Workflow**

1. Open the imported workflow
2. Click the **Activate** toggle switch (top right)
3. The workflow will start running

### **Step 5: Get Your Webhook URL**

1. In the workflow, find the **Webhook** node (first node)
2. Click on the webhook node
3. You'll see the webhook URL displayed
4. Copy this URL - it's your `N8N_WEBHOOK_URL`

## 📝 **Example Webhook URLs**

### **n8n.cloud:**
```
https://your-workspace.n8n.cloud/webhook/chatbot
```

### **Self-hosted n8n:**
```
http://localhost:5678/webhook/chatbot
```

## 🔧 **Update Your Environment**

Once you have the webhook URL, update your `.env.local`:

```env
# Replace this:
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# With your actual URL:
N8N_WEBHOOK_URL=https://your-workspace.n8n.cloud/webhook/chatbot
```

## 🎯 **What the Workflow Does**

The imported workflow:
1. **Receives** webhook requests from Hasura
2. **Validates** user authentication
3. **Sends** message to OpenRouter AI
4. **Saves** AI response to database
5. **Returns** response to Hasura

## 🔍 **Troubleshooting**

### **Workflow won't activate:**
- Check environment variables are set correctly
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

## 📊 **Next Steps After Getting Webhook URL**

1. **Update `.env.local`** with the webhook URL
2. **Set up Hasura Action** pointing to this webhook
3. **Test the complete flow**

---

**Need help?** Check the main setup checklist or create an issue.
