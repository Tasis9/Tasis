import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://urmevzcnnthruwhtlpjt.supabase.co';
const supabaseKey = 'sb_publishable_u8W9DsYW2o1mv1324hq2dg_Xus1gEoS';

export const supabase = createClient(supabaseUrl, supabaseKey);
