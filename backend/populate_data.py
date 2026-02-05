"""
MediLineage Sample Data Generator
This script populates the database with realistic sample data for demonstration
"""

import mysql.connector
from werkzeug.security import generate_password_hash
from datetime import datetime, timedelta
import random

# MySQL Configuration - MUST MATCH YOUR BACKEND
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',  # CHANGE THIS
    'password': 'Root@123',  # CHANGE THIS
    'database': 'medilineage'
}

def get_connection():
    return mysql.connector.connect(**DB_CONFIG)

def create_sample_users():
    """Create sample patients and doctors"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n👥 Creating Sample Users...")
    
    # Clear existing sample data
    cursor.execute("DELETE FROM users WHERE email LIKE '%@sample.com'")
    conn.commit()
    
    hashed_pw = generate_password_hash('password123', method='pbkdf2:sha256')
    
    # Sample Patients - Indian Names
    patients = [
        ('Ramesh Kumar', 'ramesh@sample.com', 'patient', '9876543210', '1988-03-15', 'male'),
        ('Priya Sharma', 'priya@sample.com', 'patient', '9876543211', '1992-07-22', 'female'),
        ('Amit Patel', 'amit@sample.com', 'patient', '9876543212', '1985-11-08', 'male'),
        ('Sneha Reddy', 'sneha@sample.com', 'patient', '9876543213', '1990-05-18', 'female'),
        ('Rakesh Singh', 'rakesh@sample.com', 'patient', '9876543214', '1987-09-25', 'male'),
        ('Anjali Gupta', 'anjali@sample.com', 'patient', '9876543215', '1995-01-12', 'female'),
    ]
    
    # Sample Doctors - Indian Names
    doctors = [
        ('Dr. Madhav Desai', 'drmadhav@sample.com', 'doctor', '9123456789', '1975-04-20', 'male'),
        ('Dr. Suryakant Rao', 'drsuryakant@sample.com', 'doctor', '9123456790', '1978-08-15', 'male'),
    ]
    
    patient_ids = []
    doctor_ids = []
    
    for name, email, user_type, phone, dob, gender in patients:
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type, phone, date_of_birth, gender) 
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (name, email, hashed_pw, user_type, phone, dob, gender))
        patient_ids.append(cursor.lastrowid)
    
    for name, email, user_type, phone, dob, gender in doctors:
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type, phone, date_of_birth, gender) 
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (name, email, hashed_pw, user_type, phone, dob, gender))
        doctor_ids.append(cursor.lastrowid)
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {len(patients)} patients and {len(doctors)} doctors")
    return patient_ids, doctor_ids

def create_health_metrics(patient_ids):
    """Create sample health metrics for patients"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n❤️ Creating Health Metrics...")
    
    metrics_data = [
        ('heart_rate', ['72', '75', '68', '80', '70'], 'bpm', 'normal'),
        ('blood_pressure', ['120/80', '118/78', '125/82', '115/75', '122/80'], 'mmHg', 'normal'),
        ('weight', ['75', '74.5', '75.2', '74.8', '75.1'], 'kg', 'normal'),
        ('temperature', ['98.6', '98.4', '98.7', '98.5', '98.6'], '°F', 'normal'),
        ('glucose', ['95', '92', '98', '90', '94'], 'mg/dL', 'normal'),
        ('oxygen_level', ['98', '97', '99', '98', '97'], '%', 'normal'),
    ]
    
    count = 0
    for patient_id in patient_ids:
        for metric_type, values, unit, status in metrics_data:
            for i, value in enumerate(values):
                days_ago = i * 7  # Weekly readings
                recorded_at = datetime.now() - timedelta(days=days_ago)
                
                cursor.execute("""
                    INSERT INTO health_metrics (user_id, metric_type, value, unit, status, recorded_at) 
                    VALUES (%s, %s, %s, %s, %s, %s)
                """, (patient_id, metric_type, value, unit, status, recorded_at))
                count += 1
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {count} health metric records")

def create_genetic_data(patient_ids):
    """Create sample genetic data"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n🧬 Creating Genetic Data...")
    
    genetic_samples = [
        ('BRCA1', 'Normal', 'low', 'Breast Cancer', 'No pathogenic variants detected'),
        ('BRCA2', 'Normal', 'low', 'Ovarian Cancer', 'No pathogenic variants detected'),
        ('APOE', 'e3/e4', 'moderate', 'Alzheimer\'s Disease', 'One copy of e4 variant increases risk'),
        ('MTHFR', 'C677T heterozygous', 'low', 'Cardiovascular Disease', 'Mild increase in homocysteine levels'),
        ('Factor V Leiden', 'Normal', 'low', 'Blood Clotting', 'No mutations detected'),
        ('HLA-B27', 'Positive', 'moderate', 'Autoimmune Disorders', 'Associated with increased risk'),
    ]
    
    count = 0
    for patient_id in patient_ids:
        # Each patient gets 2-4 random genetic tests
        num_tests = random.randint(2, 4)
        selected_tests = random.sample(genetic_samples, num_tests)
        
        for gene_name, variant, risk_level, condition, description in selected_tests:
            cursor.execute("""
                INSERT INTO genetic_data 
                (user_id, gene_name, variant, risk_level, medical_condition, description) 
                VALUES (%s, %s, %s, %s, %s, %s)
            """, (patient_id, gene_name, variant, risk_level, condition, description))
            count += 1
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {count} genetic records")

def create_family_tree(patient_ids):
    """Create sample family tree data"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n👨‍👩‍👧 Creating Family Trees...")
    
    family_templates = [
        ('parent', ['Father - Diabetes Type 2, Hypertension', 'Mother - Arthritis, Osteoporosis']),
        ('grandparent', ['Grandfather - Heart Disease', 'Grandmother - Breast Cancer']),
        ('sibling', ['Brother - Asthma', 'Sister - Healthy']),
    ]
    
    count = 0
    for patient_id in patient_ids:
        # Add parents
        cursor.execute("""
            INSERT INTO family_tree (user_id, relationship, name, medical_history) 
            VALUES (%s, %s, %s, %s)
        """, (patient_id, 'parent', f'Patient {patient_id} Father', 'Diabetes Type 2, Hypertension, diagnosed at age 55'))
        count += 1
        
        cursor.execute("""
            INSERT INTO family_tree (user_id, relationship, name, medical_history) 
            VALUES (%s, %s, %s, %s)
        """, (patient_id, 'parent', f'Patient {patient_id} Mother', 'Arthritis, managed with medication since age 60'))
        count += 1
        
        # Add grandparents
        cursor.execute("""
            INSERT INTO family_tree (user_id, relationship, name, medical_history) 
            VALUES (%s, %s, %s, %s)
        """, (patient_id, 'grandparent', f'Patient {patient_id} Grandfather', 'Heart Disease, passed away at age 72'))
        count += 1
        
        # Add sibling
        if random.choice([True, False]):
            cursor.execute("""
                INSERT INTO family_tree (user_id, relationship, name, medical_history) 
                VALUES (%s, %s, %s, %s)
            """, (patient_id, 'sibling', f'Patient {patient_id} Sibling', 'No major health conditions'))
            count += 1
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {count} family member records")

def create_patient_records(patient_ids, doctor_ids):
    """Create sample medical records"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n📋 Creating Patient Medical Records...")
    
    record_templates = [
        ('clinical', 'Annual Physical Examination', 'Comprehensive health checkup', 'All vitals normal, no concerns', 'Continue regular exercise and balanced diet'),
        ('clinical', 'Follow-up Consultation', 'Review of recent symptoms', 'Minor fatigue, likely stress-related', 'Recommend stress management and adequate sleep'),
        ('lab', 'Complete Blood Count', 'Routine blood work', 'All values within normal range', 'No action needed'),
        ('lab', 'Lipid Profile', 'Cholesterol screening', 'LDL slightly elevated', 'Dietary modifications recommended'),
        ('imaging', 'Chest X-Ray', 'Routine screening', 'Clear lung fields, heart size normal', 'No abnormalities detected'),
        ('genetic', 'Genetic Risk Assessment', 'Family history review', 'Moderate hereditary risk for diabetes', 'Annual glucose monitoring recommended'),
        ('prescription', 'Blood Pressure Management', 'Hypertension control', 'Stage 1 hypertension', 'Lisinopril 10mg daily, lifestyle modifications'),
    ]
    
    count = 0
    for patient_id in patient_ids:
        # Each patient gets 3-5 random records
        num_records = random.randint(3, 5)
        selected_records = random.sample(record_templates, num_records)
        
        for record_type, title, description, diagnosis, treatment in selected_records:
            doctor_id = random.choice(doctor_ids)
            days_ago = random.randint(1, 180)
            
            cursor.execute("""
                INSERT INTO patient_records 
                (patient_id, doctor_id, record_type, title, description, diagnosis, treatment) 
                VALUES (%s, %s, %s, %s, %s, %s, %s)
            """, (patient_id, doctor_id, record_type, title, description, diagnosis, treatment))
            count += 1
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {count} medical records")

def create_ai_insights(patient_ids):
    """Create sample AI insights"""
    conn = get_connection()
    cursor = conn.cursor()
    
    print("\n💡 Creating AI Insights...")
    
    insights = [
        ('genetic_pattern', 'Genetic Pattern Detected', 'Similar cholesterol levels found in multiple family members. Consider regular monitoring.', 'medium'),
        ('health_milestone', 'Health Milestone Achieved', 'Congratulations! 30 days of consistent health tracking completed.', 'low'),
        ('risk_alert', 'Family History Alert', 'Increased diabetes risk based on family history. Schedule HbA1c screening.', 'high'),
        ('recommendation', 'Exercise Recommendation', 'Your heart rate trends suggest good cardiovascular fitness. Maintain current activity level.', 'low'),
        ('genetic_pattern', 'Hereditary Risk Identified', 'Family history shows pattern of hypertension. Monitor blood pressure weekly.', 'medium'),
    ]
    
    count = 0
    for patient_id in patient_ids:
        # Each patient gets 2-3 random insights
        num_insights = random.randint(2, 3)
        selected_insights = random.sample(insights, num_insights)
        
        for insight_type, title, description, priority in selected_insights:
            cursor.execute("""
                INSERT INTO ai_insights 
                (user_id, insight_type, title, description, priority) 
                VALUES (%s, %s, %s, %s, %s)
            """, (patient_id, insight_type, title, description, priority))
            count += 1
    
    conn.commit()
    cursor.close()
    conn.close()
    
    print(f"✅ Created {count} AI insights")

def display_sample_credentials():
    """Display all sample user credentials"""
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    
    print("\n" + "="*70)
    print("📋 SAMPLE USER CREDENTIALS")
    print("="*70)
    
    cursor.execute("""
        SELECT id, full_name, email, user_type, phone 
        FROM users 
        WHERE email LIKE '%@sample.com'
        ORDER BY user_type DESC, full_name
    """)
    
    users = cursor.fetchall()
    
    print("\n👨‍⚕️ DOCTORS:")
    for user in users:
        if user['user_type'] == 'doctor':
            print(f"   ID: {user['id']:<3} | {user['full_name']:<20} | Email: {user['email']:<25} | Phone: {user['phone']}")
    
    print("\n👥 PATIENTS:")
    for user in users:
        if user['user_type'] == 'patient':
            print(f"   ID: {user['id']:<3} | {user['full_name']:<20} | Email: {user['email']:<25} | Phone: {user['phone']}")
    
    print("\n🔑 Password for all accounts: password123")
    print("="*70)
    
    cursor.close()
    conn.close()

def display_statistics():
    """Display database statistics"""
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    
    print("\n" + "="*70)
    print("📊 DATABASE STATISTICS")
    print("="*70)
    
    stats = [
        ("Users", "SELECT COUNT(*) as count FROM users"),
        ("Patients", "SELECT COUNT(*) as count FROM users WHERE user_type = 'patient'"),
        ("Doctors", "SELECT COUNT(*) as count FROM users WHERE user_type = 'doctor'"),
        ("Health Metrics", "SELECT COUNT(*) as count FROM health_metrics"),
        ("Genetic Records", "SELECT COUNT(*) as count FROM genetic_data"),
        ("Family Members", "SELECT COUNT(*) as count FROM family_tree"),
        ("Medical Records", "SELECT COUNT(*) as count FROM patient_records"),
        ("AI Insights", "SELECT COUNT(*) as count FROM ai_insights"),
    ]
    
    for label, query in stats:
        cursor.execute(query)
        result = cursor.fetchone()
        print(f"   {label:<20} : {result['count']}")
    
    print("="*70)
    
    cursor.close()
    conn.close()

def main():
    print("="*70)
    print("🏥 MEDILINEAGE SAMPLE DATA GENERATOR")
    print("="*70)
    
    try:
        # Test connection
        conn = get_connection()
        conn.close()
        print("✅ Database connection successful")
        
        # Create sample data
        patient_ids, doctor_ids = create_sample_users()
        create_health_metrics(patient_ids)
        create_genetic_data(patient_ids)
        create_family_tree(patient_ids)
        create_patient_records(patient_ids, doctor_ids)
        create_ai_insights(patient_ids)
        
        # Display results
        display_sample_credentials()
        display_statistics()
        
        print("\n✅ SAMPLE DATA GENERATED SUCCESSFULLY!")
        print("\n🚀 Next Steps:")
        print("   1. Restart backend: python app.py")
        print("   2. Login as any doctor to view patients")
        print("   3. Login as any patient to view their health data")
        print("   4. All passwords are: password123")
        print("="*70)
        
    except mysql.connector.Error as err:
        print(f"\n❌ Database Error: {err}")
        print("\n🔧 Solutions:")
        print("   1. Check MySQL is running")
        print("   2. Verify credentials in DB_CONFIG")
        print("   3. Ensure 'medilineage' database exists")

if __name__ == "__main__":
    main()