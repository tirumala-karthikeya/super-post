# Quick Setup Guide

## 1. Nhost Project Setup

1. Go to [Nhost](https://nhost.io) and create a new project
2. Note down your:
   - Subdomain (e.g., `my-chatbot`)
   - Region (e.g., `us-east-1`)
   - Hasura GraphQL URL: `https://my-chatbot.us-east-1.nhost.run/v1/graphql`
   - Admin Secret (found in Hasura Console → Settings → API)

## 2. Update Environment Variables

Update your `.env.local` file with real values:

```env
# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=my-chatbot
NEXT_PUBLIC_NHOST_REGION=us-east-1

# Hasura GraphQL Endpoint
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://my-chatbot.us-east-1.nhost.run/v1/graphql

# Hasura Admin Secret
HASURA_ADMIN_SECRET=your-actual-admin-secret

# N8n Webhook URL (will be configured in step 4)
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot
```

## 3. Database Setup

1. Go to your Nhost Hasura Console
2. Navigate to Data → SQL
3. Run the SQL from `database/schema.sql`:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create chats table
CREATE TABLE chats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create messages table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    chat_id UUID NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for chats
CREATE POLICY "Users can view their own chats" ON chats FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own chats" ON chats FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own chats" ON chats FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own chats" ON chats FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for messages
CREATE POLICY "Users can view messages in their chats" ON messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert messages in their chats" ON messages FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update messages in their chats" ON messages FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete messages in their chats" ON messages FOR DELETE USING (auth.uid() = user_id);

-- Create trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_chats_updated_at BEFORE UPDATE ON chats
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create custom type for Hasura Action
CREATE TYPE "SendMessageOutput" AS (
  "success" boolean,
  "response" text,
  "error" text
);
```

## 4. Hasura Action Setup

1. In Hasura Console, go to Actions
2. Create a new action with the configuration from `hasura/actions/sendMessage.json`
3. Set the webhook URL to your n8n webhook (will be configured in step 5)

## 5. n8n Setup

1. Deploy n8n (you can use n8n.cloud or self-host)
2. Import the workflow from `n8n/workflow.json`
3. Update the OpenRouter API key in the workflow
4. Activate the workflow and copy the webhook URL
5. Update the Hasura Action with this webhook URL

## 6. OpenRouter Setup

1. Go to [OpenRouter](https://openrouter.ai)
2. Sign up and get an API key
3. Add the API key to your n8n workflow

## 7. Test the Application

1. Run `npm run dev`
2. Open http://localhost:3001
3. Sign up with an email
4. Create a chat and send a message

## Troubleshooting

- **GraphQL errors**: Check that all environment variables are set correctly
- **Authentication errors**: Verify Nhost configuration
- **Database errors**: Ensure RLS policies are set up correctly
- **n8n errors**: Check webhook URL and OpenRouter API key

## Next Steps

Once everything is working locally:
1. Deploy to Netlify (see `DEPLOYMENT.md`)
2. Update production environment variables
3. Test the full flow
