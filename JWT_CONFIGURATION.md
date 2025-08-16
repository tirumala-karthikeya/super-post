# JWT Configuration Guide

## 🔐 Understanding JWT Configuration

The JWT secret you showed is already configured in your Nhost project:
```json
{
  "key": "{{ secrets.HASURA_GRAPHQL_JWT_SECRET }}",
  "type": "HS256"
}
```

## 📝 Environment Variables Setup

### For Your `.env.local` file:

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

# JWT Configuration (for n8n and other services)
HASURA_JWT_SECRET={{ secrets.HASURA_GRAPHQL_JWT_SECRET }}
```

## 🔧 How JWT Works in This Setup

### 1. **Nhost Handles JWT Automatically**
- Nhost automatically generates and manages JWT tokens
- The JWT secret is already configured in your Nhost project
- Your Next.js app uses Nhost SDK which handles JWT automatically

### 2. **For n8n Configuration**
When setting up n8n, you'll need the JWT secret for:
- Validating webhook requests
- Making authenticated requests to Hasura

### 3. **JWT Secret Usage**
The JWT secret is used to:
- Sign JWT tokens for authentication
- Verify JWT tokens in webhook requests
- Authenticate API calls between services

## 🚀 Next Steps

### 1. **Get the Actual JWT Secret Value**
You need to get the actual JWT secret value (not the placeholder):

1. Go to your Nhost Console
2. Navigate to **Settings** → **JWT**
3. Copy the actual JWT secret value
4. Add it to your Nhost Secrets as `HASURA_GRAPHQL_JWT_SECRET`

### 2. **For n8n Setup**
When configuring n8n environment variables, use:
- `HASURA_JWT_SECRET` = The actual JWT secret value

### 3. **For Local Development**
In your `.env.local`, you can either:
- Use the placeholder: `HASURA_JWT_SECRET={{ secrets.HASURA_GRAPHQL_JWT_SECRET }}`
- Or use the actual value: `HASURA_JWT_SECRET=your-actual-jwt-secret`

## 📊 Your Current JWT Status

✅ **JWT Configuration**: Already set up in Nhost
✅ **JWT Type**: HS256 (standard)
⚠️ **JWT Secret Value**: Need to get the actual secret value

## 🔍 Where to Find JWT Secret

1. **Nhost Console**: Settings → JWT
2. **Hasura Console**: Settings → API → JWT Settings
3. **Environment Variables**: Check your Nhost project settings

## 💡 Important Notes

- **Never commit JWT secrets** to version control
- **Use environment variables** for all secrets
- **JWT secrets should be long and random**
- **Keep JWT secrets secure** and rotate them periodically

---

**Next**: Get your actual JWT secret value and add it to your Nhost Secrets!
