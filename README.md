# Super Post Chatbot Application

A modern chatbot application built with Next.js, Nhost Auth, Hasura GraphQL, and n8n workflow automation. This application provides a complete chat experience with AI-powered responses using OpenRouter.

## Features

- 🔐 **Email Authentication** - Secure sign-up/sign-in with Nhost Auth
- 💬 **Real-time Chat** - Live messaging with GraphQL subscriptions
- 🤖 **AI Integration** - Powered by OpenRouter (GPT-3.5-turbo)
- 🔒 **Row-Level Security** - Users can only access their own data
- 📱 **Modern UI** - Beautiful, responsive interface with Tailwind CSS
- ⚡ **Real-time Updates** - Instant message delivery and chat updates

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Authentication**: Nhost Auth
- **Database**: PostgreSQL with Hasura GraphQL
- **Real-time**: GraphQL Subscriptions
- **AI Integration**: OpenRouter API via n8n
- **Styling**: Tailwind CSS, Heroicons
- **Deployment**: Netlify

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js App   │    │   Hasura        │    │   n8n Workflow  │
│                 │    │   GraphQL       │    │                 │
│  - Auth UI      │◄──►│  - Database     │◄──►│  - Webhook      │
│  - Chat UI      │    │  - RLS          │    │  - OpenRouter   │
│  - Real-time    │    │  - Actions      │    │  - Validation   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Nhost Auth    │    │   PostgreSQL    │    │   OpenRouter    │
│                 │    │                 │    │                 │
│  - User Mgmt    │    │  - Chats Table  │    │  - GPT-3.5      │
│  - JWT Tokens   │    │  - Messages     │    │  - API Access   │
│  - Permissions  │    │  - RLS Policies │    │  - Responses    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Database Schema

### Chats Table
```sql
CREATE TABLE chats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    user_id UUID NOT NULL REFERENCES auth.users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Messages Table
```sql
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    chat_id UUID NOT NULL REFERENCES chats(id),
    user_id UUID NOT NULL REFERENCES auth.users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ and npm
- Nhost account and project
- n8n instance
- OpenRouter API key

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=your-subdomain
NEXT_PUBLIC_NHOST_REGION=your-region

# Hasura GraphQL Endpoint
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://your-subdomain.your-region.nhost.run/v1/graphql

# N8n Webhook URL
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot

# OpenRouter API Key (for n8n)
OPENROUTER_API_KEY=your-openrouter-api-key

# Hasura Admin Secret
HASURA_ADMIN_SECRET=your-hasura-admin-secret
```

### 3. Database Setup

1. **Create Nhost Project**:
   - Go to [Nhost Console](https://console.nhost.io)
   - Create a new project
   - Note down your subdomain and region

2. **Run Database Schema**:
   - Execute the SQL from `database/schema.sql` in your Hasura console
   - This creates tables, indexes, and RLS policies

3. **Configure Hasura**:
   - Enable Row Level Security on both tables
   - Set up the custom action for `sendMessage`
   - Configure permissions for the `user` role

### 4. n8n Workflow Setup

1. **Import Workflow**:
   - Import the workflow from `n8n/workflow.json`
   - Configure environment variables in n8n

2. **Environment Variables**:
   ```env
   OPENROUTER_API_KEY=your-openrouter-api-key
   HASURA_GRAPHQL_URL=https://your-subdomain.your-region.nhost.run/v1/graphql
   HASURA_ADMIN_SECRET=your-hasura-admin-secret
   ```

3. **Activate Workflow**:
   - Activate the workflow in n8n
   - Copy the webhook URL and update your Hasura action

### 5. Application Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## Deployment

### Netlify Deployment

1. **Connect Repository**:
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `.next`

2. **Environment Variables**:
   - Add all environment variables in Netlify dashboard
   - Ensure `NEXT_PUBLIC_` variables are set

3. **Deploy**:
   - Netlify will automatically deploy on push to main branch

## API Endpoints

### GraphQL Queries

```graphql
# Get all chats for authenticated user
query GetChats {
  chats(order_by: { updated_at: desc }) {
    id
    title
    created_at
    updated_at
    messages_aggregate {
      aggregate {
        count
      }
    }
  }
}

# Get messages for a specific chat
query GetChatMessages($chatId: uuid!) {
  messages(
    where: { chat_id: { _eq: $chatId } }
    order_by: { created_at: asc }
  ) {
    id
    content
    role
    created_at
    chat_id
  }
}
```

### GraphQL Mutations

```graphql
# Create a new chat
mutation CreateChat($title: String!) {
  insert_chats_one(object: { title: $title }) {
    id
    title
    created_at
    updated_at
  }
}

# Send message to chatbot
mutation SendMessageAction($chatId: uuid!, $message: String!) {
  sendMessage(chatId: $chatId, message: $message) {
    success
    response
    error
  }
}
```

### GraphQL Subscriptions

```graphql
# Real-time message updates
subscription OnMessageAdded($chatId: uuid!) {
  messages(
    where: { chat_id: { _eq: $chatId } }
    order_by: { created_at: desc }
    limit: 1
  ) {
    id
    content
    role
    created_at
    chat_id
  }
}
```

## Security Features

### Row Level Security (RLS)

- Users can only access their own chats and messages
- All database operations are protected by RLS policies
- Authentication is required for all operations

### Hasura Actions

- Custom `sendMessage` action with proper validation
- User ownership verification before processing
- Secure webhook communication with n8n

### Authentication

- JWT-based authentication with Nhost
- Automatic token refresh
- Secure session management

## File Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── chat/             # Chat-related components
│   └── Dashboard.tsx     # Main dashboard
├── lib/                  # Utility libraries
│   ├── apollo-client.ts  # Apollo Client config
│   └── graphql/          # GraphQL queries/mutations
├── types/                # TypeScript types
├── database/             # Database schema
├── hasura/               # Hasura configurations
├── n8n/                  # n8n workflow
└── README.md            # Documentation
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the setup instructions

## Demo

Live demo: [Your Netlify URL]

---

**Note**: This application is designed for educational and assessment purposes. Ensure proper security measures are in place for production use.
