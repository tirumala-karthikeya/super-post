# Configuration Guide

## 🎯 Your Project Details

Based on your Nhost setup:
- **Subdomain**: `cejbfyjqcwmynfwwkdby`
- **Region**: `ap-south-1`
- **OpenRouter API Key**: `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`

## 🔐 Nhost Secrets Configuration

Add these secrets to your Nhost project:

### 1. HASURA_GRAPHQL_ADMIN_SECRET
- **Key**: `HASURA_GRAPHQL_ADMIN_SECRET`
- **Value**: Get this from Hasura Console → Settings → API

### 2. OPENROUTER_API_KEY
- **Key**: `OPENROUTER_API_KEY`
- **Value**: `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`

### 3. NHOST_WEBHOOK_SECRET (Optional)
- **Key**: `NHOST_WEBHOOK_SECRET`
- **Value**: Generate a random string for webhook security

## 📝 Environment Variables

Create a `.env.local` file in your project root with:

```env
# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=cejbfyjqcwmynfwwkdby
NEXT_PUBLIC_NHOST_REGION=ap-south-1

# Hasura GraphQL Endpoint
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1

# N8n Webhook URL (will be configured later)
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# OpenRouter API Key
OPENROUTER_API_KEY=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

# Hasura Admin Secret (get this from Hasura Console → Settings → API)
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

## 🚀 Next Steps

1. **Get Hasura Admin Secret**:
   - Go to your Nhost Hasura Console
   - Navigate to Settings → API
   - Copy the Admin Secret
   - Update `HASURA_ADMIN_SECRET` in `.env.local`

2. **Set up n8n**:
   - Go to [n8n.cloud](https://n8n.cloud)
   - Import the workflow from `n8n/workflow.json`
   - Configure environment variables in n8n
   - Get the webhook URL and update `N8N_WEBHOOK_URL`

3. **Run the application**:
   ```bash
   npm install
   npm run dev
   ```

## 🔧 Database Setup

1. Go to your Hasura Console
2. Navigate to Data → SQL
3. Run the SQL from `database/schema.sql`
4. Configure permissions for the `user` role

## 📊 Your Project URLs

- **Hasura Console**: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run/console
- **GraphQL Endpoint**: https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1
- **Auth URL**: https://cejbfyjqcwmynfwwkdby.auth.ap-south-1.nhost.run/v1
- **Local Development**: http://localhost:3000
