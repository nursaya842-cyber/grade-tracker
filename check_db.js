const { Client } = require('pg');
const client = new Client({
  connectionString: "postgres://postgres.iitacovgdwjplnrlmlcl:jkZboMgUlxYUTBk2@aws-1-us-east-1.pooler.supabase.com:6543/postgres?sslmode=require&supa=base-pooler.x",
  ssl: { rejectUnauthorized: false }
});
// Need to set NODE_TLS_REJECT_UNAUTHORIZED
async function run() {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  await client.connect();
  const res = await client.query(`
    select tgname as trigger_name
    from pg_trigger
    where tgname like '%user%';
  `);
  console.log(JSON.stringify(res.rows, null, 2));
  await client.end();
}
run().catch(console.error);
