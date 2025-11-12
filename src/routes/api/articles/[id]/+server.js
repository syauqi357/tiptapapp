import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',           // Your MySQL user
  password: '',           // Your MySQL password
  database: 'tiptapbase',    // Your database name
  charset: 'utf8mb4'
});

export async function GET({ params }) {
  console.log('🔍 GET /api/articles/' + params.id);
  
  try {
    const [rows] = await db.query(
      'SELECT * FROM article WHERE id = ?',
      [params.id]
    );
    
    if (rows.length === 0) {
      console.log('❌ Article not found');
      return new Response(JSON.stringify({ error: 'Article not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    console.log('✅ Found article:', rows[0].title);
    
    return new Response(JSON.stringify(rows[0]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
// ```

// ## Your folder structure should now be:
// ```
// src/
//   routes/
//     api/
//       articles/
//         +server.js          ← GET all + POST (you have this)
//         [id]/
//           +server.js        ← GET single article (NEW!)
//     articles/
//       +page.svelte          ← List all articles (you have this)
//       [id]/
//         +page.svelte        ← View single article (NEW!)
//     +page.svelte            ← Create article