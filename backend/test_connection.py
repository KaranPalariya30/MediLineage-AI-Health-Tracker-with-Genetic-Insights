# Test script to create test users and verify database
import mysql.connector
from werkzeug.security import generate_password_hash

# MySQL Configuration - MUST MATCH YOUR BACKEND
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',  # CHANGE THIS
    'password': 'Root@123',  # CHANGE THIS
    'database': 'medilineage'
}

def test_connection():
    try:
        print("\n" + "="*60)
        print("🔍 Testing Database Connection...")
        print("="*60)
        
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor()
        
        # Test connection
        cursor.execute("SELECT DATABASE()")
        db = cursor.fetchone()
        print(f"✅ Connected to: {db[0]}")
        
        # Check tables
        cursor.execute("SHOW TABLES")
        tables = cursor.fetchall()
        print(f"✅ Found {len(tables)} tables")
        
        # Check users table
        cursor.execute("SELECT COUNT(*) FROM users")
        user_count = cursor.fetchone()[0]
        print(f"✅ Users in database: {user_count}")
        
        cursor.close()
        conn.close()
        return True
        
    except mysql.connector.Error as err:
        print(f"❌ Connection Error: {err}")
        print("\n🔧 Solutions:")
        print("1. Make sure MySQL is running")
        print("2. Check username and password in DB_CONFIG")
        print("3. Ensure 'medilineage' database exists:")
        print("   mysql -u root -p")
        print("   CREATE DATABASE medilineage;")
        return False

def create_test_users():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        cursor = conn.cursor()
        
        print("\n" + "="*60)
        print("👥 Creating Test Users...")
        print("="*60)
        
        # Delete old test users first
        cursor.execute("DELETE FROM users WHERE email IN ('test@patient.com', 'test@doctor.com', 'john@patient.com', 'jane@doctor.com')")
        conn.commit()
        print("🗑️  Cleaned old test users")
        
        # Create properly hashed password
        hashed_pw = generate_password_hash('password123', method='pbkdf2:sha256')
        print(f"🔐 Generated hash: {hashed_pw[:50]}...")
        
        # Create test patient
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type) 
            VALUES (%s, %s, %s, %s)
        """, ('Test Patient', 'test@patient.com', hashed_pw, 'patient'))
        
        # Create test doctor
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type) 
            VALUES (%s, %s, %s, %s)
        """, ('Test Doctor', 'test@doctor.com', hashed_pw, 'doctor'))
        
        # Create John Patient
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type) 
            VALUES (%s, %s, %s, %s)
        """, ('John Doe', 'john@patient.com', hashed_pw, 'patient'))
        
        # Create Jane Doctor
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type) 
            VALUES (%s, %s, %s, %s)
        """, ('Dr. Jane Smith', 'jane@doctor.com', hashed_pw, 'doctor'))
        
        conn.commit()
        print("✅ Test users created successfully!")
        
        # Verify users
        cursor.execute("SELECT id, email, user_type, LEFT(password, 20) as pwd_preview FROM users WHERE email LIKE '%test%' OR email LIKE '%john%' OR email LIKE '%jane%'")
        users = cursor.fetchall()
        
        print("\n📋 Created Users:")
        for user in users:
            print(f"   ID: {user[0]} | Email: {user[1]:<25} | Type: {user[2]:<10} | Hash: {user[3]}...")
        
        print("\n📝 Test Credentials:")
        print("   Patient 1: test@patient.com / password123")
        print("   Patient 2: john@patient.com / password123")
        print("   Doctor 1:  test@doctor.com / password123")
        print("   Doctor 2:  jane@doctor.com / password123")
        
        cursor.close()
        conn.close()
        
    except mysql.connector.Error as err:
        print(f"❌ Error: {err}")

if __name__ == "__main__":
    print("="*60)
    print("🏥 MediLineage Database Test & Setup")
    print("="*60)
    
    if test_connection():
        create_test_users()
        print("\n" + "="*60)
        print("✅ Setup Complete!")
        print("="*60)
        print("\n🚀 Next Steps:")
        print("1. Restart backend: python app.py")
        print("2. Open frontend and login with test credentials")
        print("="*60)
    else:
        print("\n❌ Setup Failed - Fix database connection first")
        print("="*60)