# Setup Checklist

## ✅ **Step 1: Environment Configuration**

### Create `.env.local` file:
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

# Hasura Admin Secret (from your Nhost secrets)
HASURA_ADMIN_SECRET={{ secrets.HASURA_GRAPHQL_ADMIN_SECRET }}

# JWT Secret (from your Nhost secrets)
HASURA_JWT_SECRET={{ secrets.HASURA_GRAPHQL_JWT_SECRET }}
```

### Add Nhost Secrets:
- [ ] **HASURA_GRAPHQL_ADMIN_SECRET** - Get from Hasura Console → Settings → API
- [ ] **OPENROUTER_API_KEY** - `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`
- [ ] **HASURA_GRAPHQL_JWT_SECRET** - Already configured ✅

## ✅ **Step 2: Database Setup**

### Run Database Schema:
1. Go to: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run/console
2. Navigate to **Data** → **SQL**
3. Copy and paste the entire content from `database/schema.sql`
4. Click **Run**

This will create:
- [ ] `chats` table with RLS policies
- [ ] `messages` table with RLS policies
- [ ] Indexes for performance
- [ ] Triggers for `updated_at` timestamps

## ✅ **Step 3: n8n Setup**

### Option A: n8n.cloud (Recommended)
1. Go to [n8n.cloud](https://n8n.cloud)
2. Sign up for free account
3. Create new workspace
4. Import workflow from `n8n/workflow.json`

### Option B: Self-hosted n8n
```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### Configure n8n Environment Variables:
- [ ] `OPENROUTER_API_KEY` = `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`
- [ ] `HASURA_GRAPHQL_URL` = `https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1`
- [ ] `HASURA_ADMIN_SECRET` = Your Hasura admin secret

### Activate Workflow:
- [ ] Open imported workflow
- [ ] Click **Activate**
- [ ] Copy webhook URL (looks like: `https://your-n8n.com/webhook/chatbot`)
- [ ] Update `N8N_WEBHOOK_URL` in `.env.local`

## ✅ **Step 4: Hasura Action Setup**

1. Go to Hasura Console → **Actions**
2. Click **Create** → **Action**

### Action Definition:
```graphql
type Mutation {
  sendMessage(chatId: uuid!, message: String!): SendMessageOutput
}
```

### Custom Types:
```graphql
type SendMessageOutput {
  success: Boolean!
  response: String
  error: String
}
```

### Webhook Configuration:
- [ ] **Action Type**: Webhook
- [ ] **Webhook URL**: Your n8n webhook URL
- [ ] **HTTP Method**: POST
- [ ] **Forward client headers**: Enabled

## ✅ **Step 5: Application Setup**

### Install Dependencies:
```bash
npm install
```

### Start Development Server:
```bash
npm run dev
```

### Test Application:
- [ ] Open http://localhost:3000
- [ ] Sign up with email
- [ ] Create new chat
- [ ] Send message to test AI integration

## 🔧 **Troubleshooting**

### Common Issues:

**GraphQL Connection Errors:**
- Check `NEXT_PUBLIC_HASURA_GRAPHQL_URL`
- Verify Hasura admin secret
- Ensure RLS policies are configured

**Authentication Errors:**
- Verify Nhost subdomain and region
- Check JWT secret configuration
- Ensure user permissions are set up

**AI Response Errors:**
- Verify OpenRouter API key
- Check n8n workflow is active
- Ensure webhook URL is correct in Hasura action

**Database Errors:**
- Run SQL schema again
- Check RLS policies are enabled
- Verify table structure

## 📊 **Your Project URLs**

- **Hasura Console**: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run/console
- **GraphQL Endpoint**: https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1
- **Auth URL**: https://cejbfyjqcwmynfwwkdby.auth.ap-south-1.nhost.run/v1
- **Local Development**: http://localhost:3000

## 🎯 **Next Steps After Setup**

1. **Test the complete flow**: Sign up → Create chat → Send message → Get AI response
2. **Deploy to production**: Use Netlify or Vercel
3. **Monitor usage**: Check OpenRouter billing
4. **Customize**: Modify AI prompts, add features

---

**Need help?** Check the main README.md or create an issue in the repository.
