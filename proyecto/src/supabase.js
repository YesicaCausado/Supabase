// src/supabase.js
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://pvhodwnbchioncyuorcu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2aG9kd25iY2hpb25jeXVvcmN1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjY5MjE0MCwiZXhwIjoyMDc4MjY4MTQwfQ.DKnngo4ob7LRfvQ3LhCn381V6DuVu0KhJi2ARXKsZgU';
export const supabase = createClient(supabaseUrl, supabaseKey);