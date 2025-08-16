# Environment Variables Template

Create a `.env.local` file in your project root with these values:

```env
# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=cejbfyjqcwmynfwwkdby
NEXT_PUBLIC_NHOST_REGION=ap-south-1

# Hasura GraphQL Endpoint (from your Nhost env)
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1

# N8n Webhook URL (will be configured later)
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# OpenRouter API Key
OPENROUTER_API_KEY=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

# Hasura Admin Secret (from your Nhost secrets)
HASURA_ADMIN_SECRET={{ secrets.HASURA_GRAPHQL_ADMIN_SECRET }}

# JWT Secret (from your Nhost secrets)
HASURA_JWT_SECRET={{ secrets.HASURA_GRAPHQL_JWT_SECRET }}

# Additional Configuration
NEXT_PUBLIC_NHOST_AUTH_URL=https://cejbfyjqcwmynfwwkdby.auth.ap-south-1.nhost.run/v1
NEXT_PUBLIC_NHOST_STORAGE_URL=https://cejbfyjqcwmynfwwkdby.storage.ap-south-1.nhost.run/v1
NEXT_PUBLIC_NHOST_FUNCTIONS_URL=https://cejbfyjqcwmynfwwkdby.functions.ap-south-1.nhost.run/v1
```

## 🔐 Nhost Secrets to Add

In your Nhost Secrets interface, add:

1. **HASURA_GRAPHQL_ADMIN_SECRET**
   - **Key**: `HASURA_GRAPHQL_ADMIN_SECRET`
   - **Value**: Get this from Hasura Console → Settings → API

2. **HASURA_GRAPHQL_JWT_SECRET**
   - **Key**: `HASURA_GRAPHQL_JWT_SECRET`
   - **Value**: Already configured in your Nhost project

3. **OPENROUTER_API_KEY**
   - **Key**: `OPENROUTER_API_KEY`
   - **Value**: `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`

## 📊 Your Nhost URLs

From your environment variables:
- **Hasura Console**: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run/console
- **GraphQL Endpoint**: https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1
- **Auth URL**: https://cejbfyjqcwmynfwwkdby.auth.ap-south-1.nhost.run/v1
- **Storage URL**: https://cejbfyjqcwmynfwwkdby.storage.ap-south-1.nhost.run/v1
- **Functions URL**: https://cejbfyjqcwmynfwwkdby.functions.ap-south-1.nhost.run/v1
