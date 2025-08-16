# 🚀 Nhost Deployment Fix Guide

## Issue: "Error deploying the project most likely due to invalid configuration"

This error typically occurs due to missing or incorrect environment variables in your Nhost project.

## 🔧 Step-by-Step Fix

### **Step 1: Check Your Nhost Console**

1. **Go to Nhost Console**: https://console.nhost.io
2. **Select your project**: `cejbfyjqcwmynfwwkdby`
3. **Go to Settings** → **Environment Variables**

### **Step 2: Add Required Environment Variables**

Add these environment variables to your Nhost project:

```env
# Required for your application
NEXT_PUBLIC_NHOST_SUBDOMAIN=cejbfyjqcwmynfwwkdby
NEXT_PUBLIC_NHOST_REGION=ap-south-1
NEXT_PUBLIC_HASURA_GRAPHQL_URL=https://cejbfyjqcwmynfwwkdby.graphql.ap-south-1.nhost.run/v1

# OpenRouter API Key (for AI functionality)
OPENROUTER_API_KEY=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

# N8n Webhook URL (for AI integration)
N8N_WEBHOOK_URL=https://karthikeya2k04.app.n8n.cloud/webhook-test/chatbot

# Hasura Admin Secret (get this from your Nhost secrets)
HASURA_ADMIN_SECRET=your-hasura-admin-secret-here
```

### **Step 3: Get Your Hasura Admin Secret**

1. **In Nhost Console**, go to **Settings** → **Secrets**
2. **Find** `HASURA_GRAPHQL_ADMIN_SECRET`
3. **Copy the value** and add it as `HASURA_ADMIN_SECRET` in environment variables

### **Step 4: Check Database Schema**

1. **Go to Hasura Console**: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run
2. **Check if tables exist**:
   - `chats` table
   - `messages` table
3. **If tables don't exist**, run the SQL from `database/schema_fixed.sql`

### **Step 5: Verify Hasura Action**

1. **In Hasura Console**, go to **Actions**
2. **Check if `sendMessage` action exists**
3. **If not**, create it with:
   - **Action Type**: Webhook
   - **Webhook URL**: `https://karthikeya2k04.app.n8n.cloud/webhook-test/chatbot`
   - **HTTP Method**: POST
   - **Forward client headers**: ✅ Enabled

### **Step 6: Check Authentication Settings**

1. **In Nhost Console**, go to **Authentication** → **Settings**
2. **Verify**:
   - Email verification is enabled
   - Allowed email domains (or set to allow all)
   - SMTP settings are configured

### **Step 7: Redeploy**

1. **After adding all environment variables**
2. **Go to Deployments** in Nhost Console
3. **Click "Redeploy"** or trigger a new deployment

## 🔍 Common Issues & Solutions

### **Issue 1: Missing Environment Variables**
- **Solution**: Add all required environment variables listed above

### **Issue 2: Invalid Hasura Admin Secret**
- **Solution**: Get the correct secret from Nhost Console → Settings → Secrets

### **Issue 3: Database Schema Not Applied**
- **Solution**: Run the SQL schema in Hasura Console

### **Issue 4: Hasura Action Not Configured**
- **Solution**: Create the `sendMessage` action in Hasura Console

### **Issue 5: Authentication Issues**
- **Solution**: Check authentication settings in Nhost Console

## 📋 Verification Checklist

- [ ] All environment variables added to Nhost
- [ ] Hasura Admin Secret correctly set
- [ ] Database tables created (`chats`, `messages`)
- [ ] Hasura Action `sendMessage` configured
- [ ] Authentication settings verified
- [ ] Project redeployed

## 🚨 If Still Having Issues

1. **Check Nhost Logs**:
   - Go to **Deployments** → **Latest Deployment** → **Logs**
   - Look for specific error messages

2. **Check Hasura Logs**:
   - Go to **Hasura Console** → **Logs**
   - Look for any errors

3. **Verify URLs**:
   - Ensure all URLs are correct and accessible
   - Test webhook URL manually

4. **Contact Support**:
   - If issues persist, contact Nhost support with logs

## 🔗 Important URLs

- **Nhost Console**: https://console.nhost.io
- **Your Project**: https://console.nhost.io/project/cejbfyjqcwmynfwwkdby
- **Hasura Console**: https://cejbfyjqcwmynfwwkdby.hasura.ap-south-1.nhost.run
- **Your App**: https://cejbfyjqcwmynfwwkdby.app.ap-south-1.nhost.run
