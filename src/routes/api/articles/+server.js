import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',  // Change this
  password: '',  // Change this
  database: 'tiptapbase'  // Change this
});

export async function POST({ request }) {
  try {
    const { title, content } = await request.json();
    
    console.log('Received data:', { title, contentLength: content?.length });
    
    // Test connection first
    await db.query('SELECT 1');
    console.log('DB connected!');
    
    // Insert
    const [result] = await db.query(
      'INSERT INTO article (title, content) VALUES (?, ?)',
      [title, content]
    );
    
    console.log('Insert successful!', result);
    
    return new Response(JSON.stringify({ 
      success: true,
      id: result.insertId 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    // LOG THE ACTUAL ERROR
    console.error('❌ Error:', error);
    
    return new Response(JSON.stringify({ 
      error: error.message,
      details: error.stack  // More details
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// NEW: Add GET endpoint
export async function GET() {
  try {
    const [rows] = await db.query(
      'SELECT * FROM article ORDER BY time_upload DESC'
    );
    
    console.log('Fetched articles:', rows.length);
    
    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    console.error('❌ Fetch error:', error);
    
    return new Response(JSON.stringify({ 
      error: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}