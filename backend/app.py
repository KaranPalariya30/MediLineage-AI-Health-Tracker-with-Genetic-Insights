from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import jwt
from functools import wraps
import traceback
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import pickle
import os

app = Flask(__name__)

# Enable CORS for all routes
CORS(app, resources={r"/*": {"origins": "*"}})

# Configuration
app.config['SECRET_KEY'] = 'medilineage-secret-key-2024'

# MySQL Configuration
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': 'Root@123',
    'database': 'medilineage',
    'autocommit': True
}

# ==================== ML MODEL SETUP ====================

class HealthPredictionModel:
    def __init__(self):
        self.model = None
        self.scaler = StandardScaler()
        self.disease_mapping = {
            0: 'Healthy',
            1: 'Diabetes',
            2: 'Heart Disease',
            3: 'Hypertension',
            4: 'High Cholesterol'
        }
        self.load_or_train_model()
    
    def load_or_train_model(self):
        """Load existing model or train a new one"""
        model_path = 'health_model.pkl'
        scaler_path = 'health_scaler.pkl'
        
        if os.path.exists(model_path) and os.path.exists(scaler_path):
            try:
                with open(model_path, 'rb') as f:
                    self.model = pickle.load(f)
                with open(scaler_path, 'rb') as f:
                    self.scaler = pickle.load(f)
                print("✅ ML Model loaded successfully")
                return
            except Exception as e:
                print(f"⚠️ Error loading model: {e}")
        
        # Train a new model with sample data
        print("🔄 Training new ML model...")
        self.train_model()
    
    def train_model(self):
        """Train the ML model with synthetic health data"""
        # Generate synthetic training data
        np.random.seed(42)
        n_samples = 1000
        
        # Features: age, heart_rate, blood_pressure_sys, blood_pressure_dia, 
        # glucose, weight, genetic_risk_score
        X_train = []
        y_train = []
        
        for _ in range(n_samples):
            disease_type = np.random.randint(0, 5)
            
            if disease_type == 0:  # Healthy
                age = np.random.randint(20, 45)
                hr = np.random.randint(60, 80)
                bp_sys = np.random.randint(110, 130)
                bp_dia = np.random.randint(70, 85)
                glucose = np.random.randint(70, 100)
                weight = np.random.randint(55, 80)
                genetic_risk = np.random.randint(0, 3)
            
            elif disease_type == 1:  # Diabetes
                age = np.random.randint(35, 70)
                hr = np.random.randint(70, 90)
                bp_sys = np.random.randint(120, 150)
                bp_dia = np.random.randint(80, 95)
                glucose = np.random.randint(140, 250)
                weight = np.random.randint(75, 110)
                genetic_risk = np.random.randint(2, 5)
            
            elif disease_type == 2:  # Heart Disease
                age = np.random.randint(45, 75)
                hr = np.random.randint(85, 110)
                bp_sys = np.random.randint(140, 180)
                bp_dia = np.random.randint(90, 110)
                glucose = np.random.randint(90, 140)
                weight = np.random.randint(70, 100)
                genetic_risk = np.random.randint(3, 5)
            
            elif disease_type == 3:  # Hypertension
                age = np.random.randint(40, 70)
                hr = np.random.randint(75, 95)
                bp_sys = np.random.randint(140, 190)
                bp_dia = np.random.randint(90, 120)
                glucose = np.random.randint(80, 120)
                weight = np.random.randint(70, 105)
                genetic_risk = np.random.randint(2, 5)
            
            else:  # High Cholesterol
                age = np.random.randint(35, 65)
                hr = np.random.randint(65, 85)
                bp_sys = np.random.randint(120, 145)
                bp_dia = np.random.randint(75, 90)
                glucose = np.random.randint(85, 115)
                weight = np.random.randint(75, 105)
                genetic_risk = np.random.randint(2, 4)
            
            X_train.append([age, hr, bp_sys, bp_dia, glucose, weight, genetic_risk])
            y_train.append(disease_type)
        
        X_train = np.array(X_train)
        y_train = np.array(y_train)
        
        # Scale features
        X_train_scaled = self.scaler.fit_transform(X_train)
        
        # Train Random Forest
        self.model = RandomForestClassifier(
            n_estimators=100,
            max_depth=10,
            random_state=42,
            class_weight='balanced'
        )
        self.model.fit(X_train_scaled, y_train)
        
        # Save model
        try:
            with open('health_model.pkl', 'wb') as f:
                pickle.dump(self.model, f)
            with open('health_scaler.pkl', 'wb') as f:
                pickle.dump(self.scaler, f)
            print("✅ ML Model trained and saved successfully")
        except Exception as e:
            print(f"⚠️ Error saving model: {e}")
    
    def predict(self, features):
        """
        Make prediction based on health features
        features: [age, heart_rate, bp_sys, bp_dia, glucose, weight, genetic_risk]
        """
        if self.model is None:
            raise Exception("Model not loaded")
        
        features_scaled = self.scaler.transform([features])
        prediction = self.model.predict(features_scaled)[0]
        probabilities = self.model.predict_proba(features_scaled)[0]
        
        return {
            'disease': self.disease_mapping[prediction],
            'disease_code': int(prediction),
            'confidence': float(probabilities[prediction] * 100),
            'all_probabilities': {
                self.disease_mapping[i]: float(prob * 100) 
                for i, prob in enumerate(probabilities)
            }
        }
    
    def get_risk_score(self, features):
        """Calculate overall health risk score (0-100)"""
        if self.model is None:
            raise Exception("Model not loaded")
        
        features_scaled = self.scaler.transform([features])
        probabilities = self.model.predict_proba(features_scaled)[0]
        
        # Risk score: weighted sum of disease probabilities (excluding healthy)
        risk_score = sum(probabilities[1:]) * 100
        
        if risk_score < 20:
            risk_level = 'low'
        elif risk_score < 50:
            risk_level = 'moderate'
        else:
            risk_level = 'high'
        
        return {
            'risk_score': float(risk_score),
            'risk_level': risk_level
        }

# Initialize ML model
ml_model = HealthPredictionModel()

# ==================== DATABASE HELPER ====================

def get_db_connection():
    try:
        conn = mysql.connector.connect(**DB_CONFIG)
        return conn
    except mysql.connector.Error as err:
        print(f"Database connection error: {err}")
        return None

def test_database():
    conn = get_db_connection()
    if conn:
        print("✅ Database connected successfully!")
        conn.close()
        return True
    else:
        print("❌ Database connection failed!")
        return False

# ==================== AUTHENTICATION ====================

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            if token.startswith('Bearer '):
                token = token[7:]
            
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            
            conn = get_db_connection()
            cursor = conn.cursor(dictionary=True)
            cursor.execute("SELECT * FROM users WHERE id = %s", (data['user_id'],))
            current_user = cursor.fetchone()
            cursor.close()
            conn.close()
            
            if not current_user:
                return jsonify({'message': 'User not found'}), 401
                
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired'}), 401
        except Exception as e:
            print(f"Token validation error: {str(e)}")
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user, *args, **kwargs)
    
    return decorated

# ==================== BASIC ROUTES ====================

@app.route('/')
def home():
    return jsonify({
        'message': 'MediLineage API with ML',
        'version': '2.0',
        'status': 'running',
        'ml_enabled': True
    }), 200

@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy'}), 200

# ==================== AUTH ROUTES ====================

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()
        print(f"📝 Signup attempt: {data.get('email')}")
        
        required_fields = ['full_name', 'email', 'password', 'user_type']
        if not all(field in data for field in required_fields):
            return jsonify({'message': 'Missing required fields'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("SELECT id FROM users WHERE email = %s", (data['email'],))
        if cursor.fetchone():
            cursor.close()
            conn.close()
            return jsonify({'message': 'Email already registered'}), 409
        
        hashed_password = generate_password_hash(data['password'], method='pbkdf2:sha256')
        
        cursor.execute("""
            INSERT INTO users (full_name, email, password, user_type) 
            VALUES (%s, %s, %s, %s)
        """, (data['full_name'], data['email'], hashed_password, data['user_type']))
        
        user_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        print(f"✅ User created: {data['email']} (ID: {user_id})")
        return jsonify({
            'message': 'User created successfully',
            'user_id': user_id
        }), 201
        
    except Exception as e:
        print(f"❌ Signup error: {str(e)}")
        traceback.print_exc()
        return jsonify({'message': 'Server error', 'error': str(e)}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        print(f"🔑 Login attempt: {data.get('email') if data else 'No data'}")
        
        if not data or 'email' not in data or 'password' not in data:
            return jsonify({'message': 'Email and password required'}), 400
        
        conn = get_db_connection()
        if not conn:
            return jsonify({'message': 'Database connection failed'}), 500
        
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users WHERE email = %s", (data['email'],))
        user = cursor.fetchone()
        cursor.close()
        conn.close()
        
        if not user or not check_password_hash(user['password'], data['password']):
            return jsonify({'message': 'Invalid email or password'}), 401
        
        token = jwt.encode({
            'user_id': user['id'],
            'user_type': user['user_type'],
            'exp': datetime.utcnow() + timedelta(days=7)
        }, app.config['SECRET_KEY'], algorithm="HS256")
        
        print(f"✅ Login successful: {user['email']}")
        
        return jsonify({
            'token': token,
            'user': {
                'id': user['id'],
                'full_name': user['full_name'],
                'email': user['email'],
                'user_type': user['user_type']
            }
        }), 200
        
    except Exception as e:
        print(f"❌ Login error: {str(e)}")
        traceback.print_exc()
        return jsonify({'message': 'Server error', 'error': str(e)}), 500

# ==================== USER ROUTES ====================

@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    return jsonify({
        'id': current_user['id'],
        'full_name': current_user['full_name'],
        'email': current_user['email'],
        'user_type': current_user['user_type'],
        'phone': current_user.get('phone'),
        'created_at': str(current_user['created_at'])
    }), 200

# ==================== HEALTH METRICS ROUTES ====================

@app.route('/api/health-metrics', methods=['GET'])
@token_required
def get_health_metrics(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM health_metrics 
            WHERE user_id = %s 
            ORDER BY recorded_at DESC 
            LIMIT 50
        """, (current_user['id'],))
        
        metrics = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': m['id'],
            'metric_type': m['metric_type'],
            'value': m['value'],
            'unit': m.get('unit'),
            'status': m.get('status'),
            'recorded_at': str(m['recorded_at'])
        } for m in metrics]), 200
        
    except Exception as e:
        print(f"Error fetching metrics: {str(e)}")
        return jsonify({'message': 'Error fetching metrics'}), 500

@app.route('/api/health-metrics', methods=['POST'])
@token_required
def add_health_metric(current_user):
    try:
        data = request.get_json()
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO health_metrics (user_id, metric_type, value, unit, status) 
            VALUES (%s, %s, %s, %s, %s)
        """, (current_user['id'], data['metric_type'], data['value'], 
              data.get('unit'), data.get('status', 'normal')))
        
        metric_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({'message': 'Metric added', 'id': metric_id}), 201
        
    except Exception as e:
        print(f"Error adding metric: {str(e)}")
        return jsonify({'message': 'Error adding metric'}), 500

# ==================== ML PREDICTION ROUTES ====================

@app.route('/api/ml/predict', methods=['POST'])
@token_required
def ml_predict(current_user):
    """
    ML prediction endpoint - analyzes user's health data and predicts disease risk
    """
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        # Get user's age (calculate from date_of_birth or use default)
        cursor.execute("SELECT date_of_birth FROM users WHERE id = %s", (current_user['id'],))
        user_data = cursor.fetchone()
        
        if user_data and user_data['date_of_birth']:
            dob = user_data['date_of_birth']
            age = (datetime.now().date() - dob).days // 365
        else:
            age = 35  # Default age
        
        # Get latest health metrics
        cursor.execute("""
            SELECT metric_type, value 
            FROM health_metrics 
            WHERE user_id = %s 
            ORDER BY recorded_at DESC 
            LIMIT 10
        """, (current_user['id'],))
        
        metrics = cursor.fetchall()
        
        # Parse metrics
        heart_rate = 75
        bp_sys = 120
        bp_dia = 80
        glucose = 100
        weight = 70
        
        for metric in metrics:
            if metric['metric_type'] == 'heart_rate':
                try:
                    heart_rate = float(metric['value'])
                except:
                    pass
            elif metric['metric_type'] == 'blood_pressure':
                try:
                    bp_parts = metric['value'].split('/')
                    bp_sys = float(bp_parts[0])
                    bp_dia = float(bp_parts[1])
                except:
                    pass
            elif metric['metric_type'] == 'glucose':
                try:
                    glucose = float(metric['value'])
                except:
                    pass
            elif metric['metric_type'] == 'weight':
                try:
                    weight = float(metric['value'])
                except:
                    pass
        
        # Get genetic risk score
        cursor.execute("""
            SELECT COUNT(*) as high_risk_count 
            FROM genetic_data 
            WHERE user_id = %s AND risk_level = 'high'
        """, (current_user['id'],))
        
        genetic = cursor.fetchone()
        genetic_risk = genetic['high_risk_count'] if genetic else 0
        
        cursor.close()
        conn.close()
        
        # Prepare features for ML model
        features = [age, heart_rate, bp_sys, bp_dia, glucose, weight, genetic_risk]
        
        # Make prediction
        prediction = ml_model.predict(features)
        risk_score = ml_model.get_risk_score(features)
        
        # Save prediction to database
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO ml_predictions 
            (user_id, predicted_disease, confidence, risk_score, risk_level, 
             input_features, all_probabilities)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (
            current_user['id'],
            prediction['disease'],
            prediction['confidence'],
            risk_score['risk_score'],
            risk_score['risk_level'],
            str(features),
            str(prediction['all_probabilities'])
        ))
        
        prediction_id = cursor.lastrowid
        
        # Create AI insight based on prediction
        if prediction['disease'] != 'Healthy':
            cursor.execute("""
                INSERT INTO ai_insights 
                (user_id, insight_type, title, description, priority)
                VALUES (%s, %s, %s, %s, %s)
            """, (
                current_user['id'],
                'ml_prediction',
                f'Health Alert: {prediction["disease"]} Risk Detected',
                f'ML analysis suggests {prediction["confidence"]:.1f}% probability of {prediction["disease"]}. Risk level: {risk_score["risk_level"].upper()}. Please consult with your healthcare provider.',
                'high' if risk_score['risk_level'] == 'high' else 'medium'
            ))
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'success': True,
            'prediction_id': prediction_id,
            'predicted_disease': prediction['disease'],
            'confidence': round(prediction['confidence'], 2),
            'risk_score': round(risk_score['risk_score'], 2),
            'risk_level': risk_score['risk_level'],
            'all_probabilities': {k: round(v, 2) for k, v in prediction['all_probabilities'].items()},
            'analyzed_features': {
                'age': age,
                'heart_rate': heart_rate,
                'blood_pressure': f"{bp_sys}/{bp_dia}",
                'glucose': glucose,
                'weight': weight,
                'genetic_risk_factors': genetic_risk
            }
        }), 200
        
    except Exception as e:
        print(f"❌ ML Prediction error: {str(e)}")
        traceback.print_exc()
        return jsonify({
            'success': False,
            'message': 'ML prediction failed',
            'error': str(e)
        }), 500

@app.route('/api/ml/predictions/history', methods=['GET'])
@token_required
def get_prediction_history(current_user):
    """Get user's ML prediction history"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM ml_predictions 
            WHERE user_id = %s 
            ORDER BY created_at DESC 
            LIMIT 20
        """, (current_user['id'],))
        
        predictions = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': p['id'],
            'predicted_disease': p['predicted_disease'],
            'confidence': float(p['confidence']),
            'risk_score': float(p['risk_score']),
            'risk_level': p['risk_level'],
            'created_at': str(p['created_at'])
        } for p in predictions]), 200
        
    except Exception as e:
        print(f"Error fetching prediction history: {str(e)}")
        return jsonify({'message': 'Error fetching predictions'}), 500

# ==================== GENETIC DATA ROUTES ====================

@app.route('/api/genetic-data', methods=['GET'])
@token_required
def get_genetic_data(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM genetic_data 
            WHERE user_id = %s 
            ORDER BY created_at DESC
        """, (current_user['id'],))
        
        data = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': g['id'],
            'gene_name': g['gene_name'],
            'variant': g.get('variant'),
            'risk_level': g['risk_level'],
            'medical_condition': g['medical_condition'],
            'description': g.get('description'),
            'created_at': str(g['created_at'])
        } for g in data]), 200
        
    except Exception as e:
        print(f"Error fetching genetic data: {str(e)}")
        return jsonify({'message': 'Error fetching genetic data'}), 500

@app.route('/api/genetic-data', methods=['POST'])
@token_required
def add_genetic_data(current_user):
    try:
        data = request.get_json()
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO genetic_data 
            (user_id, gene_name, variant, risk_level, medical_condition, description) 
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (current_user['id'], data['gene_name'], data.get('variant'), 
              data['risk_level'], data['medical_condition'], data.get('description')))
        
        genetic_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({'message': 'Genetic data added', 'id': genetic_id}), 201
        
    except Exception as e:
        print(f"Error adding genetic data: {str(e)}")
        return jsonify({'message': 'Error adding genetic data'}), 500

# ==================== FAMILY TREE ROUTES ====================

@app.route('/api/family-tree', methods=['GET'])
@token_required
def get_family_tree(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM family_tree 
            WHERE user_id = %s 
            ORDER BY created_at DESC
        """, (current_user['id'],))
        
        family = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': f['id'],
            'relationship': f['relationship'],
            'name': f['name'],
            'medical_history': f.get('medical_history'),
            'created_at': str(f['created_at'])
        } for f in family]), 200
        
    except Exception as e:
        print(f"Error fetching family tree: {str(e)}")
        return jsonify({'message': 'Error fetching family tree'}), 500

@app.route('/api/family-tree', methods=['POST'])
@token_required
def add_family_member(current_user):
    try:
        data = request.get_json()
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO family_tree (user_id, name, relationship, medical_history) 
            VALUES (%s, %s, %s, %s)
        """, (current_user['id'], data['name'], data['relationship'], 
              data.get('medical_history')))
        
        family_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({'message': 'Family member added', 'id': family_id}), 201
        
    except Exception as e:
        print(f"Error adding family member: {str(e)}")
        return jsonify({'message': 'Error adding family member'}), 500

# ==================== PATIENT RECORDS ROUTES ====================

@app.route('/api/patient-records', methods=['GET'])
@token_required
def get_patient_records(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        if current_user['user_type'] == 'patient':
            cursor.execute("""
                SELECT pr.*, u.full_name as doctor_name 
                FROM patient_records pr
                LEFT JOIN users u ON pr.doctor_id = u.id
                WHERE pr.patient_id = %s
                ORDER BY pr.created_at DESC
            """, (current_user['id'],))
        else:
            cursor.execute("""
                SELECT pr.*, u.full_name as patient_name 
                FROM patient_records pr
                LEFT JOIN users u ON pr.patient_id = u.id
                WHERE pr.doctor_id = %s
                ORDER BY pr.created_at DESC
            """, (current_user['id'],))
        
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': r['id'],
            'patient_id': r['patient_id'],
            'doctor_id': r['doctor_id'],
            'record_type': r['record_type'],
            'title': r['title'],
            'description': r.get('description'),
            'diagnosis': r.get('diagnosis'),
            'treatment': r.get('treatment'),
            'doctor_name': r.get('doctor_name'),
            'patient_name': r.get('patient_name'),
            'created_at': str(r['created_at'])
        } for r in records]), 200
        
    except Exception as e:
        print(f"Error fetching records: {str(e)}")
        return jsonify({'message': 'Error fetching records'}), 500

@app.route('/api/patient-records', methods=['POST'])
@token_required
def create_patient_record(current_user):
    try:
        data = request.get_json()
        
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("SELECT id, user_type FROM users WHERE id = %s", (data['patient_id'],))
        patient = cursor.fetchone()
        
        if not patient or patient['user_type'] != 'patient':
            cursor.close()
            conn.close()
            return jsonify({'message': 'Invalid patient'}), 400
        
        cursor.execute("""
            INSERT INTO patient_records 
            (patient_id, doctor_id, record_type, title, description, diagnosis, treatment) 
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """, (data['patient_id'], current_user['id'], data['record_type'], 
              data['title'], data.get('description'), data.get('diagnosis'), 
              data.get('treatment')))
        
        record_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({'message': 'Record created', 'id': record_id}), 201
        
    except Exception as e:
        print(f"Error creating record: {str(e)}")
        return jsonify({'message': 'Error creating record'}), 500

# ==================== PATIENT SEARCH (DOCTORS) ====================

@app.route('/api/patients/search', methods=['GET'])
@token_required
def search_patients(current_user):
    try:
        if current_user['user_type'] != 'doctor':
            return jsonify({'message': 'Only doctors can search patients'}), 403
        
        query = request.args.get('q', '')
        
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT id, full_name, email, phone, date_of_birth, gender, created_at 
            FROM users 
            WHERE user_type = 'patient' 
            AND (full_name LIKE %s OR email LIKE %s OR id = %s)
            LIMIT 20
        """, (f'%{query}%', f'%{query}%', query if query.isdigit() else 0))
        
        patients = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': p['id'],
            'full_name': p['full_name'],
            'email': p['email'],
            'phone': p.get('phone'),
            'date_of_birth': str(p.get('date_of_birth')) if p.get('date_of_birth') else None,
            'gender': p.get('gender'),
            'created_at': str(p['created_at'])
        } for p in patients]), 200
        
    except Exception as e:
        print(f"Error searching patients: {str(e)}")
        return jsonify({'message': 'Error searching patients'}), 500

@app.route('/api/patients', methods=['GET'])
@token_required
def get_all_patients(current_user):
    try:
        if current_user['user_type'] != 'doctor':
            return jsonify({'message': 'Only doctors can view all patients'}), 403
        
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT id, full_name, email, phone, date_of_birth, gender, created_at 
            FROM users 
            WHERE user_type = 'patient'
            ORDER BY created_at DESC
            LIMIT 100
        """)
        
        patients = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': p['id'],
            'full_name': p['full_name'],
            'email': p['email'],
            'phone': p.get('phone'),
            'date_of_birth': str(p.get('date_of_birth')) if p.get('date_of_birth') else None,
            'gender': p.get('gender'),
            'created_at': str(p['created_at'])
        } for p in patients]), 200
        
    except Exception as e:
        print(f"Error fetching patients: {str(e)}")
        return jsonify({'message': 'Error fetching patients'}), 500

@app.route('/api/patients/<int:patient_id>', methods=['GET'])
@token_required
def get_patient_details(current_user, patient_id):
    try:
        if current_user['user_type'] != 'doctor':
            return jsonify({'message': 'Only doctors can view patient details'}), 403
        
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT id, full_name, email, phone, date_of_birth, gender, address, created_at 
            FROM users 
            WHERE id = %s AND user_type = 'patient'
        """, (patient_id,))
        patient = cursor.fetchone()
        
        if not patient:
            cursor.close()
            conn.close()
            return jsonify({'message': 'Patient not found'}), 404
        
        cursor.execute("""
            SELECT * FROM health_metrics 
            WHERE user_id = %s 
            ORDER BY recorded_at DESC 
            LIMIT 10
        """, (patient_id,))
        metrics = cursor.fetchall()
        
        cursor.execute("""
            SELECT * FROM genetic_data 
            WHERE user_id = %s 
            ORDER BY created_at DESC
        """, (patient_id,))
        genetic = cursor.fetchall()
        
        cursor.execute("""
            SELECT * FROM patient_records 
            WHERE patient_id = %s 
            ORDER BY created_at DESC 
            LIMIT 10
        """, (patient_id,))
        records = cursor.fetchall()
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'patient': {
                'id': patient['id'],
                'full_name': patient['full_name'],
                'email': patient['email'],
                'phone': patient.get('phone'),
                'date_of_birth': str(patient.get('date_of_birth')) if patient.get('date_of_birth') else None,
                'gender': patient.get('gender'),
                'address': patient.get('address'),
                'created_at': str(patient['created_at'])
            },
            'health_metrics': [{
                'id': m['id'],
                'metric_type': m['metric_type'],
                'value': m['value'],
                'unit': m.get('unit'),
                'status': m.get('status'),
                'recorded_at': str(m['recorded_at'])
            } for m in metrics],
            'genetic_data': [{
                'id': g['id'],
                'gene_name': g['gene_name'],
                'variant': g.get('variant'),
                'risk_level': g['risk_level'],
                'medical_condition': g['medical_condition']
            } for g in genetic],
            'records': [{
                'id': r['id'],
                'record_type': r['record_type'],
                'title': r['title'],
                'description': r.get('description'),
                'created_at': str(r['created_at'])
            } for r in records]
        }), 200
        
    except Exception as e:
        print(f"Error fetching patient details: {str(e)}")
        return jsonify({'message': 'Error fetching patient details'}), 500

# ==================== AI INSIGHTS ROUTES ====================

@app.route('/api/insights', methods=['GET'])
@token_required
def get_insights(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("""
            SELECT * FROM ai_insights 
            WHERE user_id = %s 
            ORDER BY created_at DESC 
            LIMIT 20
        """, (current_user['id'],))
        
        insights = cursor.fetchall()
        cursor.close()
        conn.close()
        
        return jsonify([{
            'id': i['id'],
            'insight_type': i['insight_type'],
            'title': i['title'],
            'description': i['description'],
            'priority': i['priority'],
            'is_read': bool(i['is_read']),
            'created_at': str(i['created_at'])
        } for i in insights]), 200
        
    except Exception as e:
        print(f"Error fetching insights: {str(e)}")
        return jsonify({'message': 'Error fetching insights'}), 500

@app.route('/api/insights/generate', methods=['POST'])
@token_required
def generate_insights(current_user):
    """Generate AI insights based on user's health data"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        # Get recent health metrics
        cursor.execute("""
            SELECT metric_type, value, status, recorded_at 
            FROM health_metrics 
            WHERE user_id = %s 
            ORDER BY recorded_at DESC 
            LIMIT 10
        """, (current_user['id'],))
        
        metrics = cursor.fetchall()
        
        if not metrics:
            cursor.close()
            conn.close()
            return jsonify({
                'message': 'No health data available for analysis',
                'insights_generated': 0
            }), 200
        
        insights_created = 0
        
        # Analyze metrics and create insights
        for metric in metrics:
            if metric['status'] in ['warning', 'critical']:
                cursor.execute("""
                    INSERT INTO ai_insights 
                    (user_id, insight_type, title, description, priority)
                    VALUES (%s, %s, %s, %s, %s)
                """, (
                    current_user['id'],
                    'health_alert',
                    f'{metric["metric_type"].replace("_", " ").title()} Alert',
                    f'Your {metric["metric_type"].replace("_", " ")} reading of {metric["value"]} is {metric["status"]}. Consider consulting your doctor.',
                    'high' if metric['status'] == 'critical' else 'medium'
                ))
                insights_created += 1
        
        # Check genetic risks
        cursor.execute("""
            SELECT COUNT(*) as high_risk 
            FROM genetic_data 
            WHERE user_id = %s AND risk_level = 'high'
        """, (current_user['id'],))
        
        genetic_risk = cursor.fetchone()
        
        if genetic_risk and genetic_risk['high_risk'] > 0:
            cursor.execute("""
                INSERT INTO ai_insights 
                (user_id, insight_type, title, description, priority)
                VALUES (%s, %s, %s, %s, %s)
            """, (
                current_user['id'],
                'genetic_risk',
                'Genetic Risk Assessment',
                f'You have {genetic_risk["high_risk"]} high-risk genetic variants. Regular screening is recommended.',
                'high'
            ))
            insights_created += 1
        
        cursor.close()
        conn.close()
        
        return jsonify({
            'message': f'Successfully generated {insights_created} new insights',
            'insights_generated': insights_created
        }), 200
        
    except Exception as e:
        print(f"Error generating insights: {str(e)}")
        return jsonify({'message': 'Error generating insights'}), 500

# ==================== DASHBOARD ANALYTICS ====================

@app.route('/api/analytics/dashboard', methods=['GET'])
@token_required
def get_dashboard_analytics(current_user):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        # Heart rate
        cursor.execute("""
            SELECT * FROM health_metrics 
            WHERE user_id = %s AND metric_type = 'heart_rate' 
            ORDER BY recorded_at DESC LIMIT 1
        """, (current_user['id'],))
        heart_rate = cursor.fetchone()
        
        # Blood pressure
        cursor.execute("""
            SELECT * FROM health_metrics 
            WHERE user_id = %s AND metric_type = 'blood_pressure' 
            ORDER BY recorded_at DESC LIMIT 1
        """, (current_user['id'],))
        blood_pressure = cursor.fetchone()
        
        # Genetic risk count
        cursor.execute("""
            SELECT COUNT(*) as count FROM genetic_data 
            WHERE user_id = %s AND risk_level = 'high'
        """, (current_user['id'],))
        genetic_risk = cursor.fetchone()
        
        # Family count
        cursor.execute("""
            SELECT COUNT(*) as count FROM family_tree 
            WHERE user_id = %s
        """, (current_user['id'],))
        family_count = cursor.fetchone()
        
        # Records count
        cursor.execute("""
            SELECT COUNT(*) as count FROM patient_records 
            WHERE patient_id = %s
        """, (current_user['id'],))
        record_count = cursor.fetchone()
        
        # Latest ML prediction
        cursor.execute("""
            SELECT * FROM ml_predictions 
            WHERE user_id = %s 
            ORDER BY created_at DESC 
            LIMIT 1
        """, (current_user['id'],))
        latest_prediction = cursor.fetchone()
        
        cursor.close()
        conn.close()
        
        dashboard = {
            'heart_rate': {
                'value': heart_rate['value'] if heart_rate else 'N/A',
                'status': heart_rate['status'] if heart_rate else 'unknown'
            },
            'blood_pressure': {
                'value': blood_pressure['value'] if blood_pressure else 'N/A',
                'status': blood_pressure['status'] if blood_pressure else 'unknown'
            },
            'genetic_risk': {
                'high_risk_count': genetic_risk['count'] if genetic_risk else 0,
                'level': 'high' if (genetic_risk and genetic_risk['count'] > 0) else 'low'
            },
            'family_count': family_count['count'] if family_count else 0,
            'record_count': record_count['count'] if record_count else 0
        }
        
        if latest_prediction:
            dashboard['ml_prediction'] = {
                'disease': latest_prediction['predicted_disease'],
                'confidence': float(latest_prediction['confidence']),
                'risk_level': latest_prediction['risk_level'],
                'risk_score': float(latest_prediction['risk_score']),
                'date': str(latest_prediction['created_at'])
            }
        
        return jsonify(dashboard), 200
        
    except Exception as e:
        print(f"Error fetching dashboard: {str(e)}")
        traceback.print_exc()
        return jsonify({'message': 'Error fetching dashboard data'}), 500

# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(e):
    return jsonify({'message': 'Endpoint not found'}), 404

@app.errorhandler(500)
def server_error(e):
    return jsonify({'message': 'Internal server error'}), 500

# ==================== MAIN ====================

if __name__ == '__main__':
    print("=" * 60)
    print("🚀 MediLineage Backend Starting...")
    print("=" * 60)
    
    if test_database():
        print(f"📡 Server: http://localhost:5000")
        print(f"🔗 Database: {DB_CONFIG['database']}")
        print(f"🌐 CORS: Enabled")
        print(f"🤖 ML Model: Active")
        print("\n💡 Test Credentials:")
        print("   Email: test@patient.com")
        print("   Password: password123")
        print("=" * 60)
        
        app.run(debug=True, host='0.0.0.0', port=5000, threaded=True)
    else:
        print("❌ Failed to start - Database connection error")
        print("Please check your MySQL credentials in DB_CONFIG")