require('dotenv').config({ path: '.env.local' })
require('dotenv').config({ path: '.env', override: false })
const { createServerClient } = require('@supabase/ssr')

const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {
    cookies: {
      get(name) { return null },
      set(name, value, options) {},
      remove(name, options) {}
    }
  }
)

async function test() {
  console.log("Testing SSR auth...")
  const { data, error } = await supabase.auth.signUp({
    email: 'test_ssr_hang@example.com',
    password: 'password123',
    options: {
      data: { role: 'student', full_name: 'Test SSR' }
    }
  })
  console.log("Output:", { data, error })
}
test().catch(console.error)
