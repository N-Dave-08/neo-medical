-- Conversations Table
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_language VARCHAR(10) NOT NULL DEFAULT 'en',
  patient_language VARCHAR(10) NOT NULL DEFAULT 'es',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages Table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_role VARCHAR(20) NOT NULL CHECK (sender_role IN ('doctor', 'patient')),
  sender_language VARCHAR(10) NOT NULL,
  original_text TEXT NOT NULL,
  translated_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);
CREATE INDEX idx_conversations_created_at ON conversations(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- For MVP, we'll use permissive policies (open access)
-- In production, implement proper authentication
CREATE POLICY "Allow all reads on conversations" ON conversations
  FOR SELECT USING (true);

CREATE POLICY "Allow all inserts on conversations" ON conversations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow all reads on messages" ON messages
  FOR SELECT USING (true);

CREATE POLICY "Allow all inserts on messages" ON messages
  FOR INSERT WITH CHECK (true);
