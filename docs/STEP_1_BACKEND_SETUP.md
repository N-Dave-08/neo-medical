# Backend Infrastructure Setup - Step 1 Complete

## What Was Created

### 1. **Supabase Configuration**
- **Client Setup**: `src/lib/supabase/client.ts` - Browser-side Supabase client
- **Server Setup**: `src/lib/supabase/server.ts` - Server-side Supabase client for API routes
- **Environment Variables**: `.env.local.example` - Template for required variables

### 2. **Database Schema**
- **Location**: `docs/supabase/schema.sql`
- **Tables**:
  - `conversations` - Stores doctor-patient conversations with language settings
  - `messages` - Stores individual messages with original and translated text
  - **Indexes**: For optimal query performance on conversation_id and timestamps
  - **RLS Policies**: Permissive policies for MVP (no auth required)

### 3. **Zod Schemas & Types**
- **Location**: `src/lib/schemas/conversation.ts`
- **Schemas**:
  - `conversationSchema` - Validates conversation data structure
  - `messageSchema` - Validates message data structure
  - `createConversationSchema` - Validates POST data for new conversations
  - `createMessageSchema` - Validates POST data for new messages
- **Type Exports**: All types exported for TypeScript safety across the app

### 4. **API Service Functions**
- **Conversations**: `src/lib/api/conversations.ts`
  - `createConversation()` - Create new conversation
  - `getConversation()` - Fetch single conversation
  - `listConversations()` - List all conversations
  
- **Messages**: `src/lib/api/messages.ts`
  - `createMessage()` - Create new message
  - `updateMessageTranslation()` - Update message with translation
  - `getConversationMessages()` - Fetch all messages in conversation
  - `searchMessages()` - Search messages by query (ilike)

### 5. **API Route Handlers**
- **POST `/api/conversations`** - Create new conversation with language settings
- **GET `/api/conversations`** - List all conversations
- **POST `/api/messages`** - Create new message
- **GET `/api/messages?conversation_id=...`** - Fetch messages for a conversation
- **PATCH `/api/messages/[id]`** - Update message with translation

### 6. **TanStack Query Hooks**
- **Location**: `src/hooks/use-conversations.ts`
- **Hooks**:
  - `useCreateConversation()` - Mutation to create conversation
  - `useConversations()` - Query to fetch all conversations
  - `useMessages()` - Query to fetch messages for a conversation
  - `useCreateMessage()` - Mutation to create message
  - `useUpdateMessageTranslation()` - Mutation to update message translation
- **Features**: Automatic cache invalidation, proper query key management, error handling

## Next Steps for Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Get your project URL and anon key from project settings
3. Create `.env.local` from `.env.local.example` and fill in credentials

### 2. Create Database Tables
1. Go to Supabase SQL Editor
2. Copy-paste contents of `docs/supabase/schema.sql`
3. Execute the SQL to create tables, indexes, and RLS policies

### 3. Install Anthropic SDK
```bash
pnpm add @anthropic-ai/sdk
```

### 4. Set Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Architecture Summary

```
Frontend (React)
    ↓
TanStack Query Hooks (useMessages, useCreateMessage, etc.)
    ↓
Next.js API Routes (/api/conversations, /api/messages)
    ↓
Service Functions (lib/api/conversations.ts, lib/api/messages.ts)
    ↓
Supabase Client (lib/supabase/server.ts)
    ↓
PostgreSQL Database
```

## Code Quality
- ✅ All code passes Biome linting
- ✅ TypeScript strict mode enabled
- ✅ Zod validation for all inputs/outputs
- ✅ Kebab-case folder names (following .cursorrules)
- ✅ Proper error handling and messages

## Ready for Step 2
Backend infrastructure is now complete. Next step: Build core chat UI component with Doctor/Patient roles, message display, and role selector.
