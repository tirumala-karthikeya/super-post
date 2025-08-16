#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setup() {
  console.log('🚀 Super Post Chatbot Setup Guide\n');
  console.log('This script will help you configure your environment variables.\n');

  console.log('📋 REQUIRED EXTERNAL SERVICES:\n');
  console.log('1. Nhost (Backend-as-a-Service)');
  console.log('   - Go to: https://nhost.io');
  console.log('   - Create account and new project');
  console.log('   - Note: subdomain, region, and admin secret\n');

  console.log('2. OpenRouter (AI API)');
  console.log('   - Go to: https://openrouter.ai');
  console.log('   - Sign up and get API key');
  console.log('   - Add credits to your account\n');

  console.log('3. n8n (Workflow Automation)');
  console.log('   - Go to: https://n8n.cloud (recommended)');
  console.log('   - Or self-host n8n');
  console.log('   - Import workflow from n8n/workflow.json\n');

  console.log('4. Netlify (Optional - for deployment)');
  console.log('   - Go to: https://netlify.com');
  console.log('   - Connect your GitHub repository\n');

  const proceed = await question('\nHave you set up these services? (y/n): ');
  
  if (proceed.toLowerCase() !== 'y') {
    console.log('\nPlease set up the required services first, then run this script again.');
    rl.close();
    return;
  }

  console.log('\n🔧 CONFIGURING ENVIRONMENT VARIABLES:\n');

  const nhostSubdomain = await question('Enter your Nhost subdomain: ');
  const nhostRegion = await question('Enter your Nhost region (e.g., us-east-1): ');
  const hasuraAdminSecret = await question('Enter your Hasura admin secret: ');
  const openRouterApiKey = await question('Enter your OpenRouter API key: ');
  
  const n8nWebhookUrl = await question('Enter your n8n webhook URL (or press Enter to configure later): ');

  const envContent = `# Nhost Configuration
NEXT_PUBLIC_NHOST_SUBDOMAIN=${nhostSubdomain}
NEXT_PUBLIC_NHOST_REGION=${nhostRegion}

# Hasura GraphQL Endpoint
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://${nhostSubdomain}.${nhostRegion}.nhost.run/v1/graphql

# N8n Webhook URL
N8N_WEBHOOK_URL=${n8nWebhookUrl || 'https://your-n8n-instance.com/webhook/chatbot'}

# OpenRouter API Key
OPENROUTER_API_KEY=${openRouterApiKey}

# Hasura Admin Secret
HASURA_ADMIN_SECRET=${hasuraAdminSecret}
`;

  const envPath = path.join(process.cwd(), '.env.local');
  fs.writeFileSync(envPath, envContent);

  console.log('\n✅ Environment variables saved to .env.local');
  console.log('\n📋 NEXT STEPS:\n');

  console.log('1. Database Setup:');
  console.log('   - Go to your Nhost Hasura Console');
  console.log('   - Navigate to Data → SQL');
  console.log('   - Run the SQL from database/schema.sql\n');

  console.log('2. n8n Workflow Setup:');
  console.log('   - Import the workflow from n8n/workflow.json');
  console.log('   - Configure environment variables in n8n');
  console.log('   - Activate the workflow and get webhook URL');
  console.log('   - Update N8N_WEBHOOK_URL in .env.local\n');

  console.log('3. Hasura Action Setup:');
  console.log('   - In Hasura Console, go to Actions');
  console.log('   - Create sendMessage action pointing to your n8n webhook\n');

  console.log('4. Install Dependencies:');
  console.log('   npm install\n');

  console.log('5. Start Development Server:');
  console.log('   npm run dev\n');

  console.log('6. Test the Application:');
  console.log('   - Open http://localhost:3000');
  console.log('   - Sign up with an email');
  console.log('   - Create a chat and send a message\n');

  console.log('🎉 Setup complete! Check the README.md for detailed instructions.');

  rl.close();
}

setup().catch(console.error);
