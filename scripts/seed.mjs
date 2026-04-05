import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Manual .env loading to avoid extra dependencies
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split('=');
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim();
      }
    });
  }
}

loadEnv();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables. Please check your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const soaps = [
  { name: 'Santara Shea Bar', price: 180, description: 'Pure orange and organic shea butter.', image_url: '/images/user_santara_2.jpg', is_active: true },
  { name: 'Vanilla Coffee Bar', price: 180, description: 'Rich coffee and creamy vanilla.', image_url: '/images/user_coffee.jpg', is_active: true },
  { name: 'Little Wonder Soap', price: 150, description: 'Handcrafted joy in every wash.', image_url: '/images/user_grapes.jpg', is_active: true },
  { name: 'Aqua Veil Bar', price: 150, description: 'Mint & Eucalyptus refreshment.', image_url: '/images/user_grapes.jpg', is_active: true },
  { name: 'Golden Silk Bar', price: 180, description: 'Luxurious daily self-ritual.', image_url: '/images/user_grapes.jpg', is_active: true },
  { name: 'Terra Glow Bar', price: 180, description: 'Warm earthy skincare ritual.', image_url: '/images/user_grapes.jpg', is_active: true }
];

async function seed() {
  console.log('Seeding ARTH Collection...');
  
  const { error: deleteError } = await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (deleteError) {
    console.error('Error clearing products:', deleteError.message);
  }

  const { data, error } = await supabase.from('products').insert(soaps).select();
  
  if (error) {
    console.error('Error seeding products:', error.message);
  } else {
    console.log(`Successfully seeded ${data.length} soaps!`);
  }
}

seed();
