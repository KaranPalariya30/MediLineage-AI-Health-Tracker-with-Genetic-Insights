import React, { useState, useEffect } from 'react';
import { Heart, Users, Activity, TrendingUp, LogOut, UserPlus, Dna, FileText, BarChart3, Menu, X, Plus, TestTube, User, Brain, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

// ========== COMPONENT DEFINITIONS (Outside Main Component) ==========

// Landing Page Component
const LandingPage = ({ setCurrentView }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
    <nav className="bg-white/90 backdrop-blur-sm shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Dna className="text-blue-600 w-8 h-8" strokeWidth={2.5} stroke="currentColor" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MediLineage
            </span>
          </div>
          <button
            onClick={() => setCurrentView('login')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>

    <div className="pt-28 px-4 pb-16 flex flex-col items-center justify-center">
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Your Health, Your Legacy
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          AI-powered health tracking with ML disease prediction to understand your health patterns across generations
        </p>
        <button 
          onClick={() => setCurrentView('login')}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform shadow-xl"
        >
          Start Tracking
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto w-full">
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Activity className="text-white w-8 h-8" strokeWidth={2.5} stroke="currentColor" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Health Tracking</h3>
          <p className="text-gray-600">Monitor vital signs and health metrics in real-time</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Dna className="text-white w-8 h-8" strokeWidth={2.5} stroke="currentColor" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Genetic Insights</h3>
          <p className="text-gray-600">Understand hereditary patterns and family history</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Brain className="text-white w-8 h-8" strokeWidth={2.5} stroke="currentColor" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">ML Predictions</h3>
          <p className="text-gray-600">AI-powered disease risk prediction and analysis</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <TrendingUp className="text-white w-8 h-8" strokeWidth={2.5} stroke="currentColor" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-gray-800">Smart Analytics</h3>
          <p className="text-gray-600">Personalized health recommendations</p>
        </div>
      </div>
    </div>
  </div>
);

// Login Page Component
const LoginPage = ({ loginForm, setLoginForm, handleLogin, loading, error, setCurrentView }) => (
  <div className="relative min-h-screen w-screen grid place-items-center overflow-hidden bg-gradient-to-br from-indigo-50 via-sky-50 to-rose-50">
    <div className="pointer-events-none fixed -top-24 -left-24 h-80 w-80 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-indigo-200 via-blue-200 to-cyan-200" />
    <div className="pointer-events-none fixed -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-pink-200 via-violet-200 to-purple-200" />

    <main className="relative z-10 w-full max-w-md mx-4 bg-white/80 backdrop-blur rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10" role="main">
      <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
        <Dna className="text-blue-600 w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4" />
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome Back</h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">Sign in to continue your health journey</p>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mb-4">
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={loginForm.email}
            onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base placeholder-gray-400"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input
            type="password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base placeholder-gray-400"
            placeholder="••••••••"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm mt-2 gap-2">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2 w-4 h-4" />
            <span className="text-gray-600">Remember me</span>
          </label>
          <button type="button" className="text-blue-600 hover:underline" onClick={() => setCurrentView('forgot')}>
            Forgot password?
          </button>
        </div>

        <div className="mt-6 sm:mt-8">
          <button
            type="button"
            onClick={handleLogin}
            disabled={loading}
            className="w-full px-6 py-2.5 sm:py-3 rounded-full font-semibold text-white text-sm sm:text-base bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 text-center">
        <p className="text-gray-600 text-xs sm:text-sm">
          Don&apos;t have an account?{" "}
          <button
            onClick={() => setCurrentView('signup')}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors text-xs sm:text-sm"
          >
            Sign Up
          </button>
        </p>
      </div>
    </main>
  </div>
);

// Sign Up Page Component
const SignUpPage = ({ signupForm, setSignupForm, handleSignup, loading, error, success, setCurrentView }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
      <div className="text-center mb-8">
        <UserPlus className="text-blue-600 w-16 h-16 mx-auto mb-4" strokeWidth={2.5} stroke="currentColor" />
        <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
        <p className="text-gray-600 mt-2">Join MediLineage today</p>
      </div>

      {error && <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg mb-4"><p className="font-medium">{error}</p></div>}
      {success && <div className="bg-green-50 border-l-4 border-green-500 text-green-700 px-4 py-3 rounded-lg mb-4"><p className="font-medium">{success}</p></div>}

      <div className="space-y-4">
        <input 
          type="text"
          value={signupForm.full_name}
          onChange={(e) => setSignupForm({...signupForm, full_name: e.target.value})}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Full Name"
        />
        <input 
          type="email"
          value={signupForm.email}
          onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Email"
        />
        <input 
          type="password"
          value={signupForm.password}
          onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Password"
        />
        <select 
          value={signupForm.user_type}
          onChange={(e) => setSignupForm({...signupForm, user_type: e.target.value})}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

        <button 
          onClick={handleSignup}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 rounded-xl hover:scale-105 transition-transform font-semibold shadow-lg disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Account'}
        </button>
      </div>

      <div className="mt-6 text-center">
        <button onClick={() => setCurrentView('login')} className="text-blue-600 font-semibold hover:underline text-sm">
          Already have an account? Sign In
        </button>
      </div>
    </div>
  </div>
);

// Dashboard Layout Component
const DashboardLayout = ({ children, sidebarOpen, setSidebarOpen, currentView, setCurrentView, userType, handleLogout, success, error }) => (
  <div className="min-h-screen bg-gray-50">
    <div className="flex">
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-blue-600 to-purple-700 text-white transition-all duration-300 min-h-screen fixed left-0 top-0 z-20`}>
        <div className="p-4">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center space-x-2">
                <Dna className="w-8 h-8" strokeWidth={2.5} />
                <span className="text-xl font-bold">MediLineage</span>
              </div>
            )}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <nav className="px-3 space-y-2 mt-4">
          <button onClick={() => setCurrentView('dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'dashboard' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <Activity className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Dashboard</span>}
          </button>
          <button onClick={() => setCurrentView('health')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'health' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <Heart className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Health Metrics</span>}
          </button>
          <button onClick={() => setCurrentView('ml-predictions')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'ml-predictions' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <Brain className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">ML Predictions</span>}
          </button>
          <button onClick={() => setCurrentView('genetics')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'genetics' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <Dna className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Genetic Data</span>}
          </button>
          <button onClick={() => setCurrentView('family')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'family' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <Users className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Family Tree</span>}
          </button>
          {userType === 'doctor' && (
            <button onClick={() => setCurrentView('patients')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'patients' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
              <FileText className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
              {sidebarOpen && <span className="font-medium">My Patients</span>}
            </button>
          )}
          <button onClick={() => setCurrentView('profile')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${currentView === 'profile' ? 'bg-white/25 shadow-lg text-white' : 'hover:bg-white/10 text-white/90 hover:text-white'}`}>
            <User className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Profile</span>}
          </button>
        </nav>

        <div className="absolute bottom-4 left-0 right-0 px-3">
          <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-colors text-white hover:text-red-100">
            <LogOut className="w-5 h-5 flex-shrink-0" strokeWidth={2.5} />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </div>

      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 transition-all duration-300`}>
        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 text-green-700 px-6 py-4 m-4 rounded-lg shadow-md">
            <p className="font-semibold">{success}</p>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-4 m-4 rounded-lg shadow-md">
            <p className="font-semibold">{error}</p>
          </div>
        )}
        {children}
      </div>
    </div>
  </div>
);

// Dashboard View Component
const Dashboard = ({ user, dashboardData, healthLogs, insights, showMLResults, latestPrediction, setShowMLResults, handleGenerateAIInsights, handleMLPrediction, loading, setCurrentView }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Welcome back, {user?.full_name || 'User'}
      </h1>
      <p className="text-gray-600">Here's your health overview</p>
    </div>

    {dashboardData && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Heart Rate</span>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Heart className="text-blue-600 w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800">{dashboardData.heart_rate.value}</div>
          <div className="text-sm text-green-600 mt-1 font-medium capitalize">{dashboardData.heart_rate.status}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Blood Pressure</span>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Activity className="text-purple-600 w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800">{dashboardData.blood_pressure.value}</div>
          <div className="text-sm text-green-600 mt-1 font-medium capitalize">{dashboardData.blood_pressure.status}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-pink-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Genetic Risk</span>
            <div className="p-2 bg-pink-100 rounded-lg">
              <Dna className="text-pink-600 w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800 capitalize">{dashboardData.genetic_risk.level}</div>
          <div className="text-sm text-green-600 mt-1 font-medium">{dashboardData.genetic_risk.high_risk_count} variants</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-orange-500 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Family Records</span>
            <div className="p-2 bg-orange-100 rounded-lg">
              <Users className="text-orange-600 w-5 h-5" strokeWidth={2.5} />
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-800">{dashboardData.family_count}</div>
          <div className="text-sm text-blue-600 mt-1 font-medium">{dashboardData.record_count} records</div>
        </div>
      </div>
    )}

    {dashboardData?.ml_prediction && (
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Brain className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Latest ML Prediction</h3>
              <p className="text-lg mb-1">Condition: <span className="font-semibold">{dashboardData.ml_prediction.disease}</span></p>
              <p className="text-sm opacity-90">Confidence: {dashboardData.ml_prediction.confidence.toFixed(1)}% | Risk Level: {dashboardData.ml_prediction.risk_level.toUpperCase()}</p>
              <p className="text-xs opacity-75 mt-2">{new Date(dashboardData.ml_prediction.date).toLocaleDateString()}</p>
            </div>
          </div>
          <button 
            onClick={() => setCurrentView('ml-predictions')}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm"
          >
            View Details
          </button>
        </div>
      </div>
    )}

    <div className="grid lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Health Logs</h3>
        <div className="space-y-3">
          {healthLogs.slice(0, 5).map((log, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div>
                <span className="text-gray-700 font-medium capitalize">{log.metric_type.replace('_', ' ')}</span>
                <p className="text-sm text-gray-500">{log.value} {log.unit}</p>
              </div>
              <span className="text-sm text-gray-500">{new Date(log.recorded_at).toLocaleDateString()}</span>
            </div>
          ))}
          {healthLogs.length === 0 && (
            <p className="text-gray-500 text-center py-8">No health logs yet. Add your first metric!</p>
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
          <h3 className="text-xl font-bold text-gray-800">AI Insights</h3>
          <div className="flex gap-2">
            <button 
              onClick={handleGenerateAIInsights}
              disabled={loading}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium disabled:opacity-50 flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
            <button 
              onClick={handleMLPrediction}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50 flex items-center gap-2"
            >
              <Brain className="w-4 h-4" />
              {loading ? 'Predicting...' : 'ML Predict'}
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {insights.slice(0, 3).map((insight, i) => (
            <div key={i} className={`p-4 rounded-lg border-l-4 ${
              insight.priority === 'high' ? 'bg-red-50 border-red-500' :
              insight.priority === 'medium' ? 'bg-blue-50 border-blue-500' :
              'bg-green-50 border-green-500'
            }`}>
              <p className={`font-semibold ${
                insight.priority === 'high' ? 'text-red-900' :
                insight.priority === 'medium' ? 'text-blue-900' :
                'text-green-900'
              }`}>
                {insight.title}
              </p>
              <p className={`text-sm mt-1 ${
                insight.priority === 'high' ? 'text-red-700' :
                insight.priority === 'medium' ? 'text-blue-700' :
                'text-green-700'
              }`}>
                {insight.description}
              </p>
            </div>
          ))}
          {insights.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No AI insights available yet</p>
              <div className="flex gap-2 justify-center flex-wrap">
                <button 
                  onClick={handleGenerateAIInsights}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  Analyze Health Data
                </button>
                <button 
                  onClick={handleMLPrediction}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Run ML Prediction
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>

    {showMLResults && latestPrediction && (
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Latest ML Prediction Results</h3>
          <button onClick={() => setShowMLResults(false)} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-xl border-2 ${
            latestPrediction.risk_level === 'high' ? 'bg-red-50 border-red-300' :
            latestPrediction.risk_level === 'moderate' ? 'bg-yellow-50 border-yellow-300' :
            'bg-green-50 border-green-300'
          }`}>
            <h4 className="font-bold text-lg mb-3">Prediction Summary</h4>
            <div className="space-y-2">
              <p><span className="font-semibold">Disease:</span> {latestPrediction.predicted_disease}</p>
              <p><span className="font-semibold">Confidence:</span> {latestPrediction.confidence}%</p>
              <p><span className="font-semibold">Risk Score:</span> {latestPrediction.risk_score}/100</p>
              <p><span className="font-semibold">Risk Level:</span> <span className="uppercase font-bold">{latestPrediction.risk_level}</span></p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-blue-50 border-2 border-blue-300">
            <h4 className="font-bold text-lg mb-3">Analyzed Features</h4>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Age:</span> {latestPrediction.analyzed_features.age} years</p>
              <p><span className="font-semibold">Heart Rate:</span> {latestPrediction.analyzed_features.heart_rate} bpm</p>
              <p><span className="font-semibold">Blood Pressure:</span> {latestPrediction.analyzed_features.blood_pressure} mmHg</p>
              <p><span className="font-semibold">Glucose:</span> {latestPrediction.analyzed_features.glucose} mg/dL</p>
              <p><span className="font-semibold">Weight:</span> {latestPrediction.analyzed_features.weight} kg</p>
              <p><span className="font-semibold">Genetic Risk Factors:</span> {latestPrediction.analyzed_features.genetic_risk_factors}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-purple-50 border-2 border-purple-300 rounded-xl">
          <h4 className="font-bold text-lg mb-3">All Disease Probabilities</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(latestPrediction.all_probabilities).map(([disease, prob]) => (
              <div key={disease} className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-sm">{disease}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${prob}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium">{prob}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}
  </div>
);

// ML Predictions View Component
const MLPredictionsView = ({ mlPredictions, handleMLPrediction, loading, showMLResults, latestPrediction, setShowMLResults }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">ML Predictions</h1>
      <p className="text-gray-600">View your disease prediction history</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">Run New Prediction</h3>
      </div>
      <p className="text-gray-600 mb-4">Click below to analyze your current health data and get an ML-powered disease risk prediction.</p>
      <button 
        onClick={handleMLPrediction}
        disabled={loading}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:scale-105 transition-transform font-semibold shadow-lg disabled:opacity-50 flex items-center gap-3"
      >
        <Brain className="w-6 h-6" />
        {loading ? 'Analyzing Your Health Data...' : 'Run ML Prediction'}
      </button>
    </div>

    {showMLResults && latestPrediction && (
      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Latest Prediction Results</h3>
          <button onClick={() => setShowMLResults(false)} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-xl border-2 ${
            latestPrediction.risk_level === 'high' ? 'bg-red-50 border-red-300' :
            latestPrediction.risk_level === 'moderate' ? 'bg-yellow-50 border-yellow-300' :
            'bg-green-50 border-green-300'
          }`}>
            <h4 className="font-bold text-lg mb-3">Prediction Summary</h4>
            <div className="space-y-2">
              <p><span className="font-semibold">Disease:</span> {latestPrediction.predicted_disease}</p>
              <p><span className="font-semibold">Confidence:</span> {latestPrediction.confidence}%</p>
              <p><span className="font-semibold">Risk Score:</span> {latestPrediction.risk_score}/100</p>
              <p><span className="font-semibold">Risk Level:</span> <span className="uppercase font-bold">{latestPrediction.risk_level}</span></p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-blue-50 border-2 border-blue-300">
            <h4 className="font-bold text-lg mb-3">Analyzed Features</h4>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Age:</span> {latestPrediction.analyzed_features.age} years</p>
              <p><span className="font-semibold">Heart Rate:</span> {latestPrediction.analyzed_features.heart_rate} bpm</p>
              <p><span className="font-semibold">Blood Pressure:</span> {latestPrediction.analyzed_features.blood_pressure} mmHg</p>
              <p><span className="font-semibold">Glucose:</span> {latestPrediction.analyzed_features.glucose} mg/dL</p>
              <p><span className="font-semibold">Weight:</span> {latestPrediction.analyzed_features.weight} kg</p>
              <p><span className="font-semibold">Genetic Risk Factors:</span> {latestPrediction.analyzed_features.genetic_risk_factors}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-purple-50 border-2 border-purple-300 rounded-xl">
          <h4 className="font-bold text-lg mb-3">All Disease Probabilities</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(latestPrediction.all_probabilities).map(([disease, prob]) => (
              <div key={disease} className="bg-white p-3 rounded-lg">
                <p className="font-semibold text-sm">{disease}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${prob}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium">{prob}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}

    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Prediction History</h3>
      <div className="space-y-3">
        {mlPredictions.map((pred, i) => (
          <div key={i} className={`p-4 rounded-lg border-l-4 ${
            pred.risk_level === 'high' ? 'bg-red-50 border-red-500' :
            pred.risk_level === 'moderate' ? 'bg-yellow-50 border-yellow-500' :
            'bg-green-50 border-green-500'
          }`}>
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <p className="font-bold text-lg">{pred.predicted_disease}</p>
                <p className="text-sm mt-1">
                  Confidence: {pred.confidence.toFixed(1)}% | Risk Score: {pred.risk_score.toFixed(1)}/100
                </p>
                <p className="text-xs mt-1 opacity-75 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(pred.created_at).toLocaleString()}
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full font-semibold uppercase text-sm ${
                pred.risk_level === 'high' ? 'bg-red-200 text-red-800' :
                pred.risk_level === 'moderate' ? 'bg-yellow-200 text-yellow-800' :
                'bg-green-200 text-green-800'
              }`}>
                {pred.risk_level}
              </div>
            </div>
          </div>
        ))}
        {mlPredictions.length === 0 && (
          <div className="text-center py-12">
            <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-4">No predictions yet</p>
            <button 
              onClick={handleMLPrediction}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Run Your First ML Prediction
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
);

// Health Metrics Component
const HealthMetrics = ({ healthMetricForm, setHealthMetricForm, handleAddHealthMetric, loading, healthLogs }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Health Metrics</h1>
      <p className="text-gray-600">Track and manage your vital signs</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Metric</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <select 
          value={healthMetricForm.metric_type}
          onChange={(e) => {
            const type = e.target.value;
            const units = {
              heart_rate: 'bpm',
              blood_pressure: 'mmHg',
              weight: 'kg',
              temperature: '°C',
              glucose: 'mg/dL',
              oxygen_level: '%'
            };
            setHealthMetricForm({...healthMetricForm, metric_type: type, unit: units[type] || ''});
          }}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="heart_rate">Heart Rate</option>
          <option value="blood_pressure">Blood Pressure</option>
          <option value="weight">Weight</option>
          <option value="temperature">Temperature</option>
          <option value="glucose">Blood Glucose</option>
          <option value="oxygen_level">Oxygen Level</option>
        </select>

        <input 
          type="text"
          value={healthMetricForm.value}
          onChange={(e) => setHealthMetricForm({...healthMetricForm, value: e.target.value})}
          placeholder="Value (e.g., 72, 120/80)"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />

        <input 
          type="text"
          value={healthMetricForm.unit}
          onChange={(e) => setHealthMetricForm({...healthMetricForm, unit: e.target.value})}
          placeholder="Unit"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />

        <select 
          value={healthMetricForm.status}
          onChange={(e) => setHealthMetricForm({...healthMetricForm, status: e.target.value})}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="normal">Normal</option>
          <option value="warning">Warning</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <button 
        onClick={handleAddHealthMetric}
        disabled={loading || !healthMetricForm.value}
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Metric
      </button>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Your Health History</h3>
      <div className="space-y-3">
        {healthLogs.map((log, i) => (
          <div key={i} className="grid sm:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg items-center">
            <div>
              <span className="font-semibold text-gray-800 capitalize">{log.metric_type.replace('_', ' ')}</span>
              <p className="text-sm text-gray-600">{new Date(log.recorded_at).toLocaleString()}</p>
            </div>
            <div className="text-2xl font-bold text-gray-800">{log.value}</div>
            <div className="text-gray-600">{log.unit}</div>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold text-center ${
              log.status === 'normal' ? 'bg-green-100 text-green-700' :
              log.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {log.status}
            </div>
          </div>
        ))}
        {healthLogs.length === 0 && (
          <p className="text-gray-500 text-center py-8">No health metrics recorded yet</p>
        )}
      </div>
    </div>
  </div>
);

// Genetic Data View Component
const GeneticDataView = ({ geneticForm, setGeneticForm, handleAddGeneticData, loading, geneticData }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Genetic Data</h1>
      <p className="text-gray-600">Manage your genetic information</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add Genetic Information</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <input 
          type="text"
          value={geneticForm.gene_name}
          onChange={(e) => setGeneticForm({...geneticForm, gene_name: e.target.value})}
          placeholder="Gene Name (e.g., BRCA1)"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        />
        <input 
          type="text"
          value={geneticForm.variant}
          onChange={(e) => setGeneticForm({...geneticForm, variant: e.target.value})}
          placeholder="Variant"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        />
        <select 
          value={geneticForm.risk_level}
          onChange={(e) => setGeneticForm({...geneticForm, risk_level: e.target.value})}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        >
          <option value="low">Low Risk</option>
          <option value="moderate">Moderate Risk</option>
          <option value="high">High Risk</option>
        </select>
        <input 
          type="text"
          value={geneticForm.medical_condition}
          onChange={(e) => setGeneticForm({...geneticForm, medical_condition: e.target.value})}
          placeholder="Medical Condition"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        />
        <textarea 
          value={geneticForm.description}
          onChange={(e) => setGeneticForm({...geneticForm, description: e.target.value})}
          placeholder="Description"
          className="sm:col-span-2 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
          rows="3"
        />
      </div>
      <button 
        onClick={handleAddGeneticData}
        disabled={loading || !geneticForm.gene_name}
        className="mt-4 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors font-semibold disabled:opacity-50 flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Genetic Data
      </button>
    </div>

    <div className="grid lg:grid-cols-2 gap-6">
      {geneticData.map((gene, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{gene.gene_name}</h3>
              {gene.variant && <p className="text-sm text-gray-600">Variant: {gene.variant}</p>}
            </div>
            <div className={`px-4 py-2 rounded-full font-semibold ${
              gene.risk_level === 'high' ? 'bg-red-100 text-red-700' :
              gene.risk_level === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {gene.risk_level}
            </div>
          </div>
          <div className="flex items-start gap-3 mb-3">
            <TestTube className="w-5 h-5 text-purple-600 mt-0.5" />
            <div>
              <p className="text-sm text-gray-600">Condition</p>
              <p className="font-semibold text-gray-800">{gene.medical_condition}</p>
            </div>
          </div>
          {gene.description && (
            <p className="text-sm text-gray-600 border-t pt-3 mt-3">{gene.description}</p>
          )}
        </div>
      ))}
      {geneticData.length === 0 && (
        <div className="lg:col-span-2 text-center py-12">
          <Dna className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No genetic data recorded yet</p>
        </div>
      )}
    </div>
  </div>
);

// Family Tree View Component
const FamilyTreeView = ({ familyForm, setFamilyForm, handleAddFamilyMember, loading, familyTree }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Family Tree</h1>
      <p className="text-gray-600">Track your family's medical history</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Add Family Member</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <input 
          type="text"
          value={familyForm.name}
          onChange={(e) => setFamilyForm({...familyForm, name: e.target.value})}
          placeholder="Full Name"
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        />
        <select 
          value={familyForm.relationship}
          onChange={(e) => setFamilyForm({...familyForm, relationship: e.target.value})}
          className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
        >
          <option value="parent">Parent</option>
          <option value="child">Child</option>
          <option value="sibling">Sibling</option>
          <option value="grandparent">Grandparent</option>
        </select>
        <textarea 
          value={familyForm.medical_history}
          onChange={(e) => setFamilyForm({...familyForm, medical_history: e.target.value})}
          placeholder="Medical History"
          className="sm:col-span-2 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
          rows="3"
        />
      </div>
      <button 
        onClick={handleAddFamilyMember}
        disabled={loading || !familyForm.name}
        className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors font-semibold disabled:opacity-50 flex items-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Family Member
      </button>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {familyTree.map((member, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-start mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">{member.name}</h3>
              <p className="text-sm text-gray-600 capitalize">{member.relationship}</p>
            </div>
          </div>
          {member.medical_history && (
            <div className="border-t pt-4">
              <p className="text-sm font-semibold text-gray-700 mb-2">Medical History:</p>
              <p className="text-sm text-gray-600">{member.medical_history}</p>
            </div>
          )}
        </div>
      ))}
      {familyTree.length === 0 && (
        <div className="sm:col-span-2 lg:col-span-3 text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No family members added yet</p>
        </div>
      )}
    </div>
  </div>
);

// Profile View Component
const ProfileView = ({ user, healthLogs, geneticData, familyTree, mlPredictions }) => (
  <div className="p-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h1>
      <p className="text-gray-600">Manage your account information</p>
    </div>

    <div className="max-w-2xl">
      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user?.full_name?.charAt(0) || 'U'}
          </div>
          <div className="ml-6">
            <h2 className="text-2xl font-bold text-gray-800">{user?.full_name}</h2>
            <p className="text-gray-600 capitalize">{user?.user_type}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
            <input 
              type="text"
              value={user?.user_type || ''}
              disabled
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 capitalize"
            />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border-2 border-blue-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Account Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Health Metrics</p>
            <p className="text-2xl font-bold text-blue-600">{healthLogs.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Genetic Records</p>
            <p className="text-2xl font-bold text-purple-600">{geneticData.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Family Members</p>
            <p className="text-2xl font-bold text-orange-600">{familyTree.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">ML Predictions</p>
            <p className="text-2xl font-bold text-pink-600">{mlPredictions.length}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PatientsView = ({ patients, searchQuery, setSearchQuery, searchPatients, fetchPatientDetails, setRecordForm, recordForm, selectedPatient, handleAddPatientRecord, loading }) => (
  <div className="p-8">
    <h1 className="text-3xl font-bold text-gray-800 mb-8">Patient Management</h1>
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <input 
        type="text"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          searchPatients(e.target.value);
        }}
        placeholder="Search patients by name, email, or ID..."
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 mb-6"
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patients.map((patient) => (
          <div 
            key={patient.id}
            onClick={() => {
              fetchPatientDetails(patient.id);
              setRecordForm({...recordForm, patient_id: patient.id});
            }}
            className="p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-blue-500 hover:shadow-md transition-all"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-3">
                {patient.full_name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{patient.full_name}</p>
                <p className="text-sm text-gray-600">ID: {patient.id}</p>
                <p className="text-xs text-gray-500">{patient.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {patients.length === 0 && (
        <p className="text-gray-500 text-center py-8">No patients found</p>
      )}
    </div>

    {selectedPatient && (
      <div className="mt-6 bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Patient Details: {selectedPatient.patient.full_name}</h3>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Contact Information</h4>
            <p className="text-sm text-gray-600">Email: {selectedPatient.patient.email}</p>
            <p className="text-sm text-gray-600">Phone: {selectedPatient.patient.phone || 'N/A'}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Recent Metrics</h4>
            {selectedPatient.health_metrics.slice(0, 3).map((m, i) => (
              <p key={i} className="text-sm text-gray-600">{m.metric_type}: {m.value} {m.unit}</p>
            ))}
          </div>
        </div>

        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-700 mb-3">Add Patient Record</h4>
          <div className="grid sm:grid-cols-2 gap-4">
            <select 
              value={recordForm.record_type}
              onChange={(e) => setRecordForm({...recordForm, record_type: e.target.value})}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="clinical">Clinical</option>
              <option value="lab">Lab Report</option>
              <option value="prescription">Prescription</option>
              <option value="consultation">Consultation</option>
            </select>
            <input 
              type="text"
              value={recordForm.title}
              onChange={(e) => setRecordForm({...recordForm, title: e.target.value})}
              placeholder="Title"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
            <textarea 
              value={recordForm.description}
              onChange={(e) => setRecordForm({...recordForm, description: e.target.value})}
              placeholder="Description"
              className="sm:col-span-2 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
              rows="2"
            />
            <input 
              type="text"
              value={recordForm.diagnosis}
              onChange={(e) => setRecordForm({...recordForm, diagnosis: e.target.value})}
              placeholder="Diagnosis"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
            <input 
              type="text"
              value={recordForm.treatment}
              onChange={(e) => setRecordForm({...recordForm, treatment: e.target.value})}
              placeholder="Treatment"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button 
            onClick={handleAddPatientRecord}
            disabled={loading || !recordForm.title}
            className="mt-4 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Record
          </button>
        </div>
      </div>
    )}
  </div>
);

// ========== MAIN COMPONENT ==========

const MediLineage = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [healthLogs, setHealthLogs] = useState([]);
  const [insights, setInsights] = useState([]);
  const [geneticData, setGeneticData] = useState([]);
  const [familyTree, setFamilyTree] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mlPredictions, setMlPredictions] = useState([]);
  const [showMLResults, setShowMLResults] = useState(false);
  const [latestPrediction, setLatestPrediction] = useState(null);

  // Form states
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ full_name: '', email: '', password: '', user_type: 'patient' });
  const [healthMetricForm, setHealthMetricForm] = useState({ metric_type: 'heart_rate', value: '', unit: 'bpm', status: 'normal' });
  const [geneticForm, setGeneticForm] = useState({ gene_name: '', variant: '', risk_level: 'low', medical_condition: '', description: '' });
  const [familyForm, setFamilyForm] = useState({ name: '', relationship: 'parent', medical_history: '' });
  const [recordForm, setRecordForm] = useState({ patient_id: '', record_type: 'clinical', title: '', description: '', diagnosis: '', treatment: '' });

  const API_URL = 'http://localhost:5000/api';

  // Auto-login
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setToken(savedToken);
        setUser(parsedUser);
        setUserType(parsedUser.user_type);
        setIsLoggedIn(true);
        setCurrentView('dashboard');
      } catch (e) {
        localStorage.clear();
        setCurrentView('landing');
      }
    } else {
      setCurrentView('landing');
    }
  }, []);

  // Fetch data when logged in
  useEffect(() => {
    if (isLoggedIn && token) {
      if (currentView === 'dashboard') {
        fetchDashboardData();
        fetchHealthMetrics();
        fetchInsights();
      } else if (currentView === 'genetics') {
        fetchGeneticData();
      } else if (currentView === 'family') {
        fetchFamilyTree();
      } else if (currentView === 'patients') {
        fetchPatients();
      } else if (currentView === 'ml-predictions') {
        fetchMLPredictions();
      }
    }
  }, [isLoggedIn, token, currentView]);

  // Clear messages
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // API Functions
  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`${API_URL}/analytics/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchHealthMetrics = async () => {
    try {
      const response = await fetch(`${API_URL}/health-metrics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setHealthLogs(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchInsights = async () => {
    try {
      const response = await fetch(`${API_URL}/insights`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setInsights(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchGeneticData = async () => {
    try {
      const response = await fetch(`${API_URL}/genetic-data`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setGeneticData(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchFamilyTree = async () => {
    try {
      const response = await fetch(`${API_URL}/family-tree`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setFamilyTree(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await fetch(`${API_URL}/patients`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setPatients(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchMLPredictions = async () => {
    try {
      const response = await fetch(`${API_URL}/ml/predictions/history`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMlPredictions(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const searchPatients = async (query) => {
    if (!query) {
      fetchPatients();
      return;
    }
    try {
      const response = await fetch(`${API_URL}/patients/search?q=${query}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setPatients(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const fetchPatientDetails = async (patientId) => {
    try {
      const response = await fetch(`${API_URL}/patients/${patientId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setSelectedPatient(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginForm.email.trim(), password: loginForm.password })
      });

      const data = await response.json();

      if (response.ok) {
        setToken(data.token);
        setUser(data.user);
        setUserType(data.user.user_type);
        setIsLoggedIn(true);
        setCurrentView('dashboard');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupForm)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Account created! Please login.');
        setTimeout(() => setCurrentView('login'), 2000);
      } else {
        setError(data.message || 'Signup failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddHealthMetric = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/health-metrics`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(healthMetricForm)
      });

      if (response.ok) {
        setSuccess('Health metric added!');
        setHealthMetricForm({ metric_type: 'heart_rate', value: '', unit: 'bpm', status: 'normal' });
        fetchHealthMetrics();
        fetchDashboardData();
      }
    } catch (err) {
      setError('Failed to add metric');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGeneticData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/genetic-data`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(geneticForm)
      });

      if (response.ok) {
        setSuccess('Genetic data added!');
        setGeneticForm({ gene_name: '', variant: '', risk_level: 'low', medical_condition: '', description: '' });
        fetchGeneticData();
      }
    } catch (err) {
      setError('Failed to add genetic data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddFamilyMember = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/family-tree`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(familyForm)
      });

      if (response.ok) {
        setSuccess('Family member added!');
        setFamilyForm({ name: '', relationship: 'parent', medical_history: '' });
        fetchFamilyTree();
      }
    } catch (err) {
      setError('Failed to add family member');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPatientRecord = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/patient-records`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(recordForm)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Patient record added successfully!');
        setRecordForm({ patient_id: '', record_type: 'clinical', title: '', description: '', diagnosis: '', treatment: '' });
      } else {
        setError(data.message || 'Failed to add record');
      }
    } catch (err) {
      setError('Failed to add record');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAIInsights = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/insights/generate`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(data.message);
        fetchInsights();
        fetchDashboardData();
      } else {
        setError(data.message || 'Failed to generate insights');
      }
    } catch (err) {
      setError('Failed to generate insights');
    } finally {
      setLoading(false);
    }
  };

  const handleMLPrediction = async () => {
    setLoading(true);
    setError('');
    setShowMLResults(false);
    
    try {
      const response = await fetch(`${API_URL}/ml/predict`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setLatestPrediction(data);
        setShowMLResults(true);
        setSuccess('ML Prediction completed successfully!');
        fetchInsights();
        fetchDashboardData();
        fetchMLPredictions();
      } else {
        setError(data.message || data.error || 'ML prediction failed');
      }
    } catch (err) {
      setError('ML service unavailable');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('landing');
    setUserType(null);
    setUser(null);
    setToken(null);
    setDashboardData(null);
    setHealthLogs([]);
    setInsights([]);
    setGeneticData([]);
    setFamilyTree([]);
    setMlPredictions([]);
    setLatestPrediction(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Render logic
  if (!isLoggedIn) {
    if (currentView === 'login') {
      return <LoginPage 
        loginForm={loginForm}
        setLoginForm={setLoginForm}
        handleLogin={handleLogin}
        loading={loading}
        error={error}
        setCurrentView={setCurrentView}
      />;
    }
    if (currentView === 'signup') {
      return <SignUpPage 
        signupForm={signupForm}
        setSignupForm={setSignupForm}
        handleSignup={handleSignup}
        loading={loading}
        error={error}
        success={success}
        setCurrentView={setCurrentView}
      />;
    }
    return <LandingPage setCurrentView={setCurrentView} />;
  }

  return (
    <DashboardLayout
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      currentView={currentView}
      setCurrentView={setCurrentView}
      userType={userType}
      handleLogout={handleLogout}
      success={success}
      error={error}
    >
      {currentView === 'dashboard' && (
        <Dashboard 
          user={user}
          dashboardData={dashboardData}
          healthLogs={healthLogs}
          insights={insights}
          showMLResults={showMLResults}
          latestPrediction={latestPrediction}
          setShowMLResults={setShowMLResults}
          handleGenerateAIInsights={handleGenerateAIInsights}
          handleMLPrediction={handleMLPrediction}
          loading={loading}
          setCurrentView={setCurrentView}
        />
      )}
      {currentView === 'health' && (
        <HealthMetrics 
          healthMetricForm={healthMetricForm}
          setHealthMetricForm={setHealthMetricForm}
          handleAddHealthMetric={handleAddHealthMetric}
          loading={loading}
          healthLogs={healthLogs}
        />
      )}
      {currentView === 'ml-predictions' && (
        <MLPredictionsView 
          mlPredictions={mlPredictions}
          handleMLPrediction={handleMLPrediction}
          loading={loading}
          showMLResults={showMLResults}
          latestPrediction={latestPrediction}
          setShowMLResults={setShowMLResults}
        />
      )}
      {currentView === 'genetics' && (
        <GeneticDataView 
          geneticForm={geneticForm}
          setGeneticForm={setGeneticForm}
          handleAddGeneticData={handleAddGeneticData}
          loading={loading}
          geneticData={geneticData}
        />
      )}
      {currentView === 'family' && (
        <FamilyTreeView 
          familyForm={familyForm}
          setFamilyForm={setFamilyForm}
          handleAddFamilyMember={handleAddFamilyMember}
          loading={loading}
          familyTree={familyTree}
        />
      )}
      {currentView === 'patients' && (
        <PatientsView 
          patients={patients}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchPatients={searchPatients}
          fetchPatientDetails={fetchPatientDetails}
          setRecordForm={setRecordForm}
          recordForm={recordForm}
          selectedPatient={selectedPatient}
          handleAddPatientRecord={handleAddPatientRecord}
          loading={loading}
        />
      )}
      {currentView === 'profile' && (
        <ProfileView 
          user={user}
          healthLogs={healthLogs}
          geneticData={geneticData}
          familyTree={familyTree}
          mlPredictions={mlPredictions}
        />
      )}
    </DashboardLayout>
  );
};

export default MediLineage;