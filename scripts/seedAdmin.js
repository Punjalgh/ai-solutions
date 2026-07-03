require('dotenv').config();

const bcrypt = require('bcryptjs');
const db = require('../src/config/db');

async function seedAdmin() {
  const name = 'AI-Solutions Admin';
  const email = 'admin@ai-solutions.local';
  const password = 'Admin@123';
  const hash = await bcrypt.hash(password, 12);

  await db.query(
    `INSERT INTO admins (name, email, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO UPDATE
     SET name = EXCLUDED.name,
         password_hash = EXCLUDED.password_hash`,
    [name, email, hash]
  );

  console.log('Default admin account created:');
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
  process.exit(0);
}

seedAdmin().catch((error) => {
  console.error(error);
  process.exit(1);
});
