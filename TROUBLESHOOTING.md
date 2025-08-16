# 🔧 Authentication Troubleshooting Guide

## Issue 1: 401 Unauthorized Error

### **Problem**: Getting 401 error when trying to sign in

### **Solutions**:

1. **Check Email Verification**:
   - After signing up, check your email for a verification link
   - Click the verification link in the email
   - Try signing in again

2. **Check Credentials**:
   - Make sure you're using the correct email and password
   - Passwords are case-sensitive

3. **Clear Browser Data**:
   - Clear cookies and local storage
   - Try in an incognito/private window

4. **Check Nhost Settings**:
   - Go to your Nhost Console
   - Check if email verification is enabled
   - Verify your email domain is allowed

## Issue 2: Sign Up Not Redirecting

### **Problem**: After signing up, the form stays on the same page

### **Solutions**:

1. **Check Email for Verification**:
   - Look for a verification email from Nhost
   - Check spam/junk folder
   - Click the verification link

2. **Use the "Continue to Sign In" Button**:
   - After successful signup, click the green "Continue to Sign In" button
   - This will take you to the sign-in form

3. **Manual Navigation**:
   - Click "Already have an account? Sign in" link
   - Or refresh the page and try signing in

## Testing the Authentication Flow

### **Step 1: Sign Up**
1. Go to `http://localhost:3000`
2. Click "Don't have an account? Sign up"
3. Fill in email and password
4. Click "Create account"
5. You should see: "Account created successfully! Please check your email to verify your account."

### **Step 2: Verify Email**
1. Check your email inbox
2. Look for email from Nhost
3. Click the verification link
4. You should be redirected to a success page

### **Step 3: Sign In**
1. Go back to `http://localhost:3000`
2. Click "Continue to Sign In" or manually switch to sign-in form
3. Enter your email and password
4. Click "Sign in"
5. You should be redirected to the dashboard

## Common Error Messages

- **"Invalid email or password"**: Check credentials or verify email
- **"Email already in use"**: Try signing in instead or use a different email
- **"Please check your email and click the verification link"**: Verify your email first

## Nhost Console Settings

1. Go to your Nhost Console: `https://console.nhost.io`
2. Select your project: `cejbfyjqcwmynfwwkdby`
3. Go to **Authentication** → **Settings**
4. Check:
   - Email verification is enabled
   - Allowed email domains
   - SMTP settings (if using custom email)

## Still Having Issues?

1. **Check Browser Console**: Look for any JavaScript errors
2. **Check Network Tab**: See the actual API responses
3. **Try Different Browser**: Test in Chrome, Firefox, or Edge
4. **Check Environment Variables**: Ensure `.env.local` is properly configured
