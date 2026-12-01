const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 18 for SQL Server};Server=ADITI\\SQLEXPRESS;Database=master;Trusted_Connection=yes;TrustServerCertificate=yes;'
};

async function testConnection() {
  try {
    console.log('Attempting to connect with connectionString...');
    await sql.connect(config);
    console.log('Connected to ADITI\\SQLEXPRESS successfully!');
    process.exit(0);
  } catch (err1) {
    console.error('Failed ADITI\\SQLEXPRESS:', err1.message);
    process.exit(1);
  }
}

testConnection();
