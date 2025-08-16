# External Services Setup Guide

This guide will walk you through setting up all the external services required to run the Super Post chatbot application.

## 🎯 Overview

The application requires these external services:
1. **Nhost** - Backend-as-a-Service (Auth + Database + GraphQL)
2. **OpenRouter** - AI API for chatbot responses
3. **n8n** - Workflow automation for AI integration
4. **Netlify** - Hosting (optional, for deployment)

## 1. Nhost Setup

### Step 1: Create Nhost Account
1. Go to [nhost.io](https://nhost.io)
2. Click "Get Started" and create a free account
3. Verify your email address

### Step 2: Create New Project
1. Click "Create New Project"
2. Choose a project name (this becomes your subdomain)
3. Select a region (choose closest to your users)
4. Wait for project creation (takes 2-3 minutes)

### Step 3: Get Project Details
1. Note down your **subdomain** (e.g., `my-chatbot`)
2. Note down your **region** (e.g., `us-east-1`)
3. Go to **Hasura Console** → **Settings** → **API**
4. Copy your **Admin Secret**

### Step 4: Database Setup
1. Go to **Hasura Console** → **Data** → **SQL**
2. Copy and paste the entire SQL from `database/schema.sql`
3. Click "Run" to execute the SQL
4. This creates:
   - `chats` and `messages` tables
   - Row Level Security (RLS) policies
   - Triggers and functions

### Step 5: Configure Permissions
1. Go to **Data** → **chats** → **Permissions**
2. Enable permissions for the `user` role:
   - **Select**: `user_id = auth.uid()`
   - **Insert**: `user_id = auth.uid()`
   - **Update**: `user_id = auth.uid()`
   - **Delete**: `user_id = auth.uid()`
3. Repeat for the `messages` table

## 2. OpenRouter Setup

### Step 1: Create Account
1. Go to [openrouter.ai](https://openrouter.ai)
2. Click "Sign Up" and create an account
3. Verify your email

### Step 2: Get API Key
1. Go to **API Keys** section
2. Click "Create API Key"
3. Give it a name (e.g., "Super Post Chatbot")
4. Copy the API key (starts with `sk-`)

### Step 3: Add Credits
1. Go to **Billing** section
2. Add credits to your account
3. They offer free credits for new users
4. GPT-3.5-turbo costs ~$0.002 per 1K tokens

## 3. n8n Setup

### Option A: n8n.cloud (Recommended)
1. Go to [n8n.cloud](https://n8n.cloud)
2. Sign up for a free account
3. Create a new workspace
4. Import the workflow from `n8n/workflow.json`

### Option B: Self-hosted n8n
1. Install n8n using Docker:
   ```bash
   docker run -it --rm \
     --name n8n \
     -p 5678:5678 \
     -v ~/.n8n:/home/node/.n8n \
     n8nio/n8n
   ```
2. Access n8n at `http://localhost:5678`
3. Import the workflow from `n8n/workflow.json`

### Step 2: Configure Environment Variables
In your n8n instance, add these environment variables:
- `OPENROUTER_API_KEY`: Your OpenRouter API key
- `HASURA_GRAPHQL_URL`: Your Hasura GraphQL URL
- `HASURA_ADMIN_SECRET`: Your Hasura admin secret

### Step 3: Activate Workflow
1. Open the imported workflow
2. Click "Activate" to enable it
3. Copy the webhook URL (looks like: `https://your-n8n.com/webhook/chatbot`)

## 4. Hasura Action Setup

### Step 1: Create Action
1. Go to your **Hasura Console** → **Actions**
2. Click "Create" → "Action"
3. Use this configuration:

**Action Definition:**
```graphql
type Mutation {
  sendMessage(chatId: uuid!, message: String!): SendMessageOutput
}
```

**Custom Types:**
```graphql
type SendMessageOutput {
  success: Boolean!
  response: String
  error: String
}
```

### Step 2: Configure Webhook
1. Set **Action Type** to "Webhook"
2. Set **Webhook URL** to your n8n webhook URL
3. Set **HTTP Method** to "POST"
4. Enable **Forward client headers**
5. Click "Create Action"

## 5. Environment Configuration

### Step 1: Create .env.local
Create a `.env.local` file in your project root:

```env
# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=your-subdomain
NEXT_PUBLIC_NHOST_REGION=your-region

# Hasura GraphQL Endpoint
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://your-subdomain.your-region.nhost.run/v1/graphql

# N8n Webhook URL
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# OpenRouter API Key
OPENROUTER_API_KEY=your-openrouter-api-key

# Hasura Admin Secret
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

### Step 2: Use Setup Script
Alternatively, run the setup script:
```bash
npm run setup
```

## 6. Application Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Test the Application
1. Open `http://localhost:3000`
2. Sign up with an email address
3. Create a new chat
4. Send a message to test the AI integration

## 7. Deployment (Optional)

### Netlify Deployment
1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Add all environment variables in Netlify dashboard
6. Deploy!

## 🔧 Troubleshooting

### Common Issues

**GraphQL Connection Errors:**
- Check your `NEXT_PUBLIC_HASURA_GRAPHQL_URL`
- Verify your Hasura admin secret
- Ensure RLS policies are configured correctly

**Authentication Errors:**
- Verify Nhost subdomain and region
- Check that user permissions are set up
- Ensure JWT tokens are being sent correctly

**AI Response Errors:**
- Verify OpenRouter API key
- Check n8n workflow is active
- Ensure webhook URL is correct in Hasura action

**Database Errors:**
- Run the SQL schema again
- Check RLS policies are enabled
- Verify table structure matches schema

### Getting Help

1. Check the **README.md** for detailed documentation
2. Review **QUICK_SETUP.md** for step-by-step instructions
3. Check **DEPLOYMENT.md** for deployment-specific guidance
4. Create an issue in the repository if you need help

## 📊 Cost Estimation

**Free Tier Services:**
- Nhost: Free tier available
- n8n.cloud: Free tier available
- Netlify: Free tier available

**Paid Services:**
- OpenRouter: Pay-per-use, ~$0.002 per 1K tokens
- Estimated cost: $1-5/month for moderate usage

## ✅ Checklist

- [ ] Nhost project created and configured
- [ ] Database schema executed
- [ ] RLS policies configured
- [ ] OpenRouter API key obtained
- [ ] n8n workflow imported and activated
- [ ] Hasura action configured
- [ ] Environment variables set
- [ ] Application running locally
- [ ] Chat functionality tested
- [ ] Deployment configured (optional)

---

**Need help?** Check the main README.md or create an issue in the repository.
