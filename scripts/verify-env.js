#!/usr/bin/env node

/**
 * Environment Variables Verification Script
 * Run this to check if all required environment variables are set
 */

const requiredEnvVars = [
  'NEXT_PUBLIC_NHOST_SUBDOMAIN',
  'NEXT_PUBLIC_NHOST_REGION',
  'NEXT_PUBLIC_HASURA_GRAPHQL_URL',
  'OPENROUTER_API_KEY',
  'N8N_WEBHOOK_URL',
  'HASURA_ADMIN_SECRET'
];

const optionalEnvVars = [
  'NEXT_PUBLIC_NHOST_AUTH_URL',
  'NEXT_PUBLIC_NHOST_STORAGE_URL',
  'NEXT_PUBLIC_NHOST_FUNCTIONS_URL'
];

console.log('🔍 Checking Environment Variables...\n');

let allRequiredPresent = true;
let missingVars = [];

// Check required variables
console.log('📋 Required Environment Variables:');
requiredEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value.substring(0, 20)}${value.length > 20 ? '...' : ''}`);
  } else {
    console.log(`❌ ${varName}: MISSING`);
    allRequiredPresent = false;
    missingVars.push(varName);
  }
});

console.log('\n📋 Optional Environment Variables:');
optionalEnvVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value.substring(0, 20)}${value.length > 20 ? '...' : ''}`);
  } else {
    console.log(`⚠️  ${varName}: Not set (optional)`);
  }
});

console.log('\n📊 Summary:');
if (allRequiredPresent) {
  console.log('✅ All required environment variables are set!');
  console.log('🚀 Your application should work correctly.');
} else {
  console.log('❌ Missing required environment variables:');
  missingVars.forEach(varName => {
    console.log(`   - ${varName}`);
  });
  console.log('\n🔧 To fix this:');
  console.log('1. Create a .env.local file in your project root');
  console.log('2. Add the missing variables');
  console.log('3. For Nhost deployment, add them to your Nhost project settings');
}

// Check specific values
console.log('\n🔍 Specific Checks:');

const subdomain = process.env.NEXT_PUBLIC_NHOST_SUBDOMAIN;
if (subdomain && subdomain !== 'cejbfyjqcwmynfwwkdby') {
  console.log(`⚠️  Subdomain mismatch: Expected 'cejbfyjqcwmynfwwkdby', got '${subdomain}'`);
}

const region = process.env.NEXT_PUBLIC_NHOST_REGION;
if (region && region !== 'ap-south-1') {
  console.log(`⚠️  Region mismatch: Expected 'ap-south-1', got '${region}'`);
}

const hasuraUrl = process.env.NEXT_PUBLIC_HASURA_GRAPHQL_URL;
if (hasuraUrl && !hasuraUrl.includes('cejbfyjqcwmynfwwkdby')) {
  console.log(`⚠️  Hasura URL doesn't match your subdomain`);
}

console.log('\n📝 Next Steps:');
if (!allRequiredPresent) {
  console.log('1. Add missing environment variables');
  console.log('2. Restart your development server');
  console.log('3. For Nhost: Add variables in Nhost Console → Settings → Environment Variables');
} else {
  console.log('1. Your local environment is properly configured');
  console.log('2. For Nhost deployment, ensure the same variables are set in Nhost Console');
  console.log('3. Test your application locally first');
}
