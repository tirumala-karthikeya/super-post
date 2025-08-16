# Deployment Guide - Super Post Chatbot

This guide will walk you through deploying the Super Post Chatbot application to Netlify and configuring all required services.

## Prerequisites

Before starting, ensure you have:
- A GitHub account
- A Nhost account
- An n8n instance (cloud or self-hosted)
- An OpenRouter API key
- A Netlify account

## Step 1: Set Up Nhost Project

### 1.1 Create Nhost Project
1. Go to [Nhost Console](https://console.nhost.io)
2. Click "Create Project"
3. Choose a name and region
4. Wait for the project to be created

### 1.2 Configure Database
1. Go to your project's Hasura Console
2. Navigate to the SQL Editor
3. Execute the SQL from `database/schema.sql`
4. This creates:
   - `chats` table with RLS
   - `messages` table with RLS
   - Proper indexes and triggers

### 1.3 Set Up Hasura Action
1. In Hasura Console, go to "Actions" tab
2. Create a new action with the following configuration:

**Action Definition:**
```json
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
```

**Custom Type:**
```sql
CREATE TYPE "SendMessageOutput" AS (
  "success" boolean,
  "response" text,
  "error" text
);
```

### 1.4 Configure Permissions
1. Go to "Data" → "chats" → "Permissions"
2. Set up permissions for the `user` role:
   - **Select**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Insert**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Update**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Delete**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`

3. Go to "Data" → "messages" → "Permissions"
4. Set up permissions for the `user` role:
   - **Select**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Insert**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Update**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`
   - **Delete**: `{"user_id": {"_eq": "X-Hasura-User-Id"}}`

## Step 2: Set Up n8n Workflow

### 2.1 Import Workflow
1. Open your n8n instance
2. Go to "Workflows" → "Import from file"
3. Upload the `n8n/workflow.json` file
4. The workflow will be imported with all nodes

### 2.2 Configure Environment Variables
In your n8n instance, set these environment variables:

```env
OPENROUTER_API_KEY=your-openrouter-api-key
HASURA_GRAPHQL_URL=https://your-subdomain.your-region.nhost.run/v1/graphql
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

### 2.3 Activate Workflow
1. Click "Activate" on the workflow
2. Copy the webhook URL (it will look like: `https://your-n8n-instance.com/webhook/chatbot`)

### 2.4 Update Hasura Action
1. Go back to Hasura Console
2. Edit the `sendMessage` action
3. Replace `{{N8N_WEBHOOK_URL}}` with your actual n8n webhook URL

## Step 3: Get OpenRouter API Key

1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up for an account
3. Go to "API Keys" section
4. Create a new API key
5. Copy the key for use in n8n

## Step 4: Deploy to Netlify

### 4.1 Prepare Repository
1. Push your code to a GitHub repository
2. Ensure all files are committed

### 4.2 Connect to Netlify
1. Go to [Netlify](https://netlify.com)
2. Click "New site from Git"
3. Choose GitHub and select your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

### 4.3 Set Environment Variables
In Netlify dashboard, go to "Site settings" → "Environment variables" and add:

```env
NEXT_PUBLIC_NHOST_SUBDOMAIN=your-subdomain
NEXT_PUBLIC_NHOST_REGION=your-region
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://your-subdomain.your-region.nhost.run/v1/graphql
```

### 4.4 Deploy
1. Click "Deploy site"
2. Wait for the build to complete
3. Your site will be live at `https://your-site-name.netlify.app`

## Step 5: Test the Application

### 5.1 Test Authentication
1. Visit your deployed site
2. Try signing up with a new email
3. Verify you can sign in and out

### 5.2 Test Chat Functionality
1. Create a new chat
2. Send a message
3. Verify the AI responds
4. Check real-time updates

### 5.3 Test Security
1. Try accessing the site without authentication
2. Verify RLS is working by checking data isolation

## Troubleshooting

### Common Issues

**1. Build Failures**
- Check that all dependencies are in `package.json`
- Verify Node.js version compatibility
- Check build logs in Netlify

**2. Authentication Issues**
- Verify Nhost configuration
- Check environment variables
- Ensure CORS is properly configured

**3. GraphQL Errors**
- Verify Hasura endpoint URL
- Check RLS policies
- Ensure proper permissions

**4. n8n Workflow Issues**
- Check webhook URL is accessible
- Verify environment variables
- Test OpenRouter API key

**5. Real-time Not Working**
- Check WebSocket connection
- Verify subscription queries
- Ensure proper authentication headers

### Debug Steps

1. **Check Browser Console** for JavaScript errors
2. **Check Network Tab** for failed requests
3. **Check n8n Execution Logs** for workflow issues
4. **Check Hasura Logs** for GraphQL errors
5. **Check Netlify Build Logs** for deployment issues

## Security Checklist

- [ ] RLS policies are properly configured
- [ ] Environment variables are set securely
- [ ] API keys are not exposed in client code
- [ ] CORS is properly configured
- [ ] Authentication is required for all operations
- [ ] Input validation is in place

## Performance Optimization

- [ ] Enable caching where appropriate
- [ ] Optimize GraphQL queries
- [ ] Use proper indexes
- [ ] Monitor API usage
- [ ] Set up error tracking

## Monitoring

Consider setting up:
- Error tracking (Sentry)
- Performance monitoring
- API usage analytics
- User analytics

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the README.md
3. Check service documentation
4. Create an issue in the repository

---

**Note**: This deployment guide assumes you have basic familiarity with the services used. Refer to official documentation for detailed service-specific setup instructions.
