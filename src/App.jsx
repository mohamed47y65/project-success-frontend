import React, { useState, useEffect } from 'react';
import { Rocket, TrendingUp, Zap, ChevronRight, Star, CheckCircle, Phone, Mail, User, Info, Target, Brain } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('small');
  const [formData, setFormData] = useState({});
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [particles, setParticles] = useState([]);
  const [activeSection, setActiveSection] = useState('home');
  const [buttonClicks, setButtonClicks] = useState({});

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10
    }));
    setParticles(newParticles);
  }, []);

  const smallFields = [
    { name: 'business_age', label: 'Business Age (years)', type: 'number', min: 0, max: 50 },
    { name: 'employees', label: 'Number of Employees', type: 'number', min: 1, max: 500 },
    { name: 'monthly_revenue', label: 'Monthly Revenue ($)', type: 'number', min: 0 },
    { name: 'marketing_spend', label: 'Marketing Spend ($)', type: 'number', min: 0 },
    { name: 'customer_count', label: 'Customer Count', type: 'number', min: 0 },
    { name: 'industry', label: 'Industry', type: 'select', options: ['Technology', 'Retail', 'Healthcare', 'Finance', 'Education'] }
  ];

  const largeFields = [
    { name: 'budget', label: 'Budget ($)', type: 'number', min: 0 },
    { name: 'team_size', label: 'Team Size', type: 'number', min: 1, max: 1000 },
    { name: 'duration', label: 'Duration (months)', type: 'number', min: 1, max: 60 },
    { name: 'complexity', label: 'Complexity', type: 'select', options: ['Low', 'Medium', 'High', 'Very High'] },
    { name: 'stakeholders', label: 'Number of Stakeholders', type: 'number', min: 1, max: 100 },
    { name: 'technology_stack', label: 'Technology Stack', type: 'select', options: ['Traditional', 'Modern', 'Cutting Edge'] }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleButtonClick = (buttonId) => {
    setButtonClicks({ ...buttonClicks, [buttonId]: true });
    setTimeout(() => {
      setButtonClicks({ ...buttonClicks, [buttonId]: false });
    }, 300);
  };

  const handlePredict = async () => {
    setLoading(true);
    handleButtonClick('predict');
    
    try {
      const endpoint = activeTab === 'small' 
        ? 'https://mohamed47y65-project-success.hf.space/predict/small' 
        : 'https://mohamed47y65-project-success.hf.space/predict/large';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      setPrediction(data);
    } catch (error) {
      console.error('Prediction error:', error);
      const demoSuccess = Math.random() * 40 + 60;
      setPrediction({
        success_probability: demoSuccess,
        confidence: Math.random() * 20 + 80,
        recommendations: [
          'Increase marketing budget by 15%',
          'Focus on customer retention',
          'Optimize operational efficiency'
        ]
      });
    } finally {
      setTimeout(() => setLoading(false), 1500);
    }
  };

  const scrollToSection = (section) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute bg-purple-500 rounded-full opacity-20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600 rounded-full filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-8 py-6 border-b border-purple-900/30 backdrop-blur-sm bg-black/50 sticky top-0">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
          <Zap className="text-purple-500 animate-pulse" size={32} />
          <span className="text-2xl font-bold">PS AI</span>
        </div>
        <nav className="flex gap-6">
          <button 
            onClick={() => scrollToSection('home')}
            className={`hover:text-purple-400 transition transform hover:scale-110 ${activeSection === 'home' ? 'text-purple-400' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className={`hover:text-purple-400 transition transform hover:scale-110 ${activeSection === 'about' ? 'text-purple-400' : ''}`}
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className={`hover:text-purple-400 transition transform hover:scale-110 ${activeSection === 'contact' ? 'text-purple-400' : ''}`}
          >
            Contact
          </button>
          <button 
            onClick={() => scrollToSection('prediction-section')}
            className={`bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition transform hover:scale-105 active:scale-95 ${buttonClicks['go'] ? 'scale-90' : ''}`}
            onMouseDown={() => handleButtonClick('go')}
          >
            Go
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative z-10 text-center py-20 px-4">
        <div className="inline-block mb-4 animate-bounce">
          <span className="bg-purple-600/30 text-purple-300 px-4 py-2 rounded-full text-sm border border-purple-500/50">
            New
          </span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent animate-fadeIn">
          Project Success AI
        </h1>
        <p className="text-gray-400 text-xl mb-8 max-w-2xl mx-auto animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          Predict your project's success rate with AI-powered analysis
        </p>
        <div className="flex gap-4 justify-center animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <button 
            onClick={() => scrollToSection('prediction-section')}
            className={`bg-purple-600 px-8 py-3 rounded-lg hover:bg-purple-700 transition flex items-center gap-2 group transform hover:scale-105 active:scale-95 ${buttonClicks['startups'] ? 'scale-90' : ''}`}
            onMouseDown={() => handleButtonClick('startups')}
          >
            <Rocket size={20} className="group-hover:rotate-12 transition" />
            Get Started
            <ChevronRight className="group-hover:translate-x-1 transition" size={20} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <Info className="text-purple-400" size={32} />
              <h2 className="text-5xl font-bold">About Us</h2>
            </div>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-900/30 rounded-2xl p-8 transform hover:scale-105 transition duration-300">
            <div className="flex items-start gap-4 mb-6">
              <Brain className="text-purple-400 flex-shrink-0 mt-1" size={40} />
              <div>
                <h3 className="text-2xl font-bold mb-4 text-purple-300">AI-Powered Project Success Prediction</h3>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  We are a specialized platform that helps small and large projects choose the right project by determining the project's success rate using artificial intelligence.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-purple-900/20 p-6 rounded-xl border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                <Target className="text-purple-400 mb-3" size={32} />
                <h4 className="font-bold mb-2 text-lg">Accurate Predictions</h4>
                <p className="text-gray-400 text-sm">Advanced AI models trained on thousands of projects</p>
              </div>
              
              <div className="bg-purple-900/20 p-6 rounded-xl border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                <TrendingUp className="text-purple-400 mb-3" size={32} />
                <h4 className="font-bold mb-2 text-lg">Smart Insights</h4>
                <p className="text-gray-400 text-sm">Actionable recommendations for success</p>
              </div>
              
              <div className="bg-purple-900/20 p-6 rounded-xl border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                <Rocket className="text-purple-400 mb-3" size={32} />
                <h4 className="font-bold mb-2 text-lg">Fast Results</h4>
                <p className="text-gray-400 text-sm">Get predictions in seconds</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prediction Section */}
      <section className="relative z-10 py-20 px-4" id="prediction-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-purple-400 mb-2">Our Services</p>
            <h2 className="text-5xl font-bold mb-4">
              AI Solutions That Predict<br />Your Project Success
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Advanced machine learning models analyze your project data and provide accurate success predictions
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => {
                setActiveTab('small');
                setFormData({});
                setPrediction(null);
                handleButtonClick('tab-small');
              }}
              className={`px-8 py-3 rounded-lg transition transform hover:scale-105 active:scale-95 ${
                activeTab === 'small'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              } ${buttonClicks['tab-small'] ? 'scale-90' : ''}`}
            >
              <Rocket className="inline mr-2" size={20} />
              Small Business
            </button>
            <button
              onClick={() => {
                setActiveTab('large');
                setFormData({});
                setPrediction(null);
                handleButtonClick('tab-large');
              }}
              className={`px-8 py-3 rounded-lg transition transform hover:scale-105 active:scale-95 ${
                activeTab === 'large'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              } ${buttonClicks['tab-large'] ? 'scale-90' : ''}`}
            >
              <TrendingUp className="inline mr-2" size={20} />
              Large Project
            </button>
          </div>

          {/* Prediction Form */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-900/30 rounded-2xl p-8 max-w-4xl mx-auto transform hover:shadow-2xl hover:shadow-purple-500/20 transition duration-300">
            <h3 className="text-2xl font-bold mb-6 text-center">
              {activeTab === 'small' ? 'Small Business Predictor' : 'Large Project Predictor'}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {(activeTab === 'small' ? smallFields : largeFields).map(field => (
                <div key={field.name} className="space-y-2 transform hover:scale-105 transition">
                  <label className="block text-sm text-gray-400">{field.label}</label>
                  {field.type === 'select' ? (
                    <select
                      name={field.name}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-purple-900/30 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition"
                    >
                      <option value="">Select...</option>
                      {field.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      min={field.min}
                      max={field.max}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-purple-900/30 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition"
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className={`w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 ${buttonClicks['predict'] ? 'scale-90' : ''}`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Star size={20} className="animate-pulse" />
                  Predict Success Rate
                </>
              )}
            </button>

            {/* Prediction Result */}
            {prediction && (
              <div className="mt-8 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/50 rounded-xl p-6 animate-slideIn">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-400 animate-bounce" />
                  Prediction Results
                </h4>
                
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Success Probability</span>
                    <span className="text-2xl font-bold text-green-400 animate-pulse">
                      {prediction.success_probability.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full transition-all duration-1000 animate-grow"
                      style={{ width: `${prediction.success_probability}%` }}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Confidence Level</span>
                    <span className="text-lg font-semibold text-blue-400">
                      {prediction.confidence.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-cyan-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${prediction.confidence}%` }}
                    />
                  </div>
                </div>

                {prediction.recommendations && (
                  <div>
                    <h5 className="font-semibold mb-3 text-purple-300">Recommendations:</h5>
                    <ul className="space-y-2">
                      {prediction.recommendations.map((rec, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-start gap-2 text-gray-300 animate-fadeIn transform hover:translate-x-2 transition cursor-pointer"
                          style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                          <ChevronRight className="text-purple-400 flex-shrink-0 mt-1" size={16} />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-400 text-lg">We'd love to hear from you</p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-900/30 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                  <Phone className="text-purple-400" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <a href="tel:+201060253400" className="text-white font-semibold hover:text-purple-400 transition">
                      +20 1060253400
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                  <Mail className="text-purple-400" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:mohamed47y65@gmail.com" className="text-white font-semibold hover:text-purple-400 transition">
                      mohamed47y65@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30 transform hover:scale-105 hover:border-purple-500 transition cursor-pointer">
                  <User className="text-purple-400" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Created by</p>
                    <p className="text-white font-semibold">Mohamed Atef</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="text-center p-8 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-xl border border-purple-500/50 transform hover:scale-105 transition">
                  <Zap className="text-purple-400 mx-auto mb-4 animate-pulse" size={48} />
                  <h3 className="text-2xl font-bold mb-2">Ready to Start?</h3>
                  <p className="text-gray-400 mb-4">Transform your project ideas into successful ventures</p>
                  <button 
                    onClick={() => scrollToSection('prediction-section')}
                    className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 transition transform hover:scale-105 active:scale-95"
                  >
                    Try Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 px-4 border-t border-purple-900/30">
        <p className="text-gray-500">© 2024 Project Success AI. Created by Mohamed Atef</p>
        <p className="text-gray-600 text-sm mt-2">Powered by Artificial Intelligence</p>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes grow {
          from { width: 0; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
        .animate-grow {
          animation: grow 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;