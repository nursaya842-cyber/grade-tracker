require('dotenv').config({ path: '.env.local' })
require('dotenv').config({ path: '.env', override: false })

const { createClient } = require('@supabase/supabase-js')
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

console.log("URL:", supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  console.log("Testing auth...")
  try {
      const { data, error } = await supabase.auth.signUp({
        email: 'test_hang_user2@example.com',
        password: 'password123',
        options: {
          data: {
            role: 'student',
            full_name: 'Test Hang'
          }
        }
      })
      console.log("Auth output:", { data, error })
  } catch (err) {
      console.error("Caught error:", err)
  }
}

test()
