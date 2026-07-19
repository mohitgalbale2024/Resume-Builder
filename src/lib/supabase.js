import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vacrutaishhrzbspufyd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhY3J1dGFpc2hocnpic3B1ZnlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ0NDc0MjIsImV4cCI6MjEwMDAyMzQyMn0.y7C2FioCVKu2A_8CHqgg7krodgX_1ku-7ztuIOW9EX0';

export const supabase = createClient(supabaseUrl, supabaseKey);
