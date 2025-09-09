import { useState } from 'react';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  const handleEmailSubmit = () => {
    if (email && email.includes('@')) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 4000);
    }
  };

  const features = [
    {
      title: "Precision Measuring Lines",
      description: "Built-in measurement marks help you track your daily vegetable intake accurately"
    },
    {
      title: "Pure Vegetable Goodness",
      description: "100% natural vegetables with minimal sugar content for maximum health benefits"
    },
    {
      title: "Variety of Flavors",
      description: "From classic carrot to exotic green blends - find your perfect healthy taste"
    },
    {
      title: "Premium Quality",
      description: "Carefully selected vegetables processed to retain maximum nutritional value"
    }
  ];

  const juiceTypes = [
    { name: "Pure Carrot", color: "bg-orange-400", description: "Rich in beta-carotene" },
    { name: "Green Power", color: "bg-green-500", description: "Packed with iron & vitamins" },
    { name: "Beet Boost", color: "bg-red-500", description: "Natural energy enhancer" },
    { name: "Celery Fresh", color: "bg-green-300", description: "Hydrating & detoxifying" }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-green-500 to-green-600 text-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🥬</div>
              <span className="text-xl font-bold">Healthometer</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#features" className="hover:text-green-200 transition-colors">Features</a>
              <a href="#products" className="hover:text-green-200 transition-colors">Products</a>
              <a href="#signup" className="hover:text-green-200 transition-colors">Stay Tuned</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-white to-green-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                  Measure Your Health
                </span>
                <br />
                <span className="text-green-500">Sip by Sip</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Revolutionary vegetable juice bottles with built-in measuring lines. 
                Track your daily nutrition intake with precision while enjoying pure, 
                minimal sugar vegetable goodness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-full font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                  Discover Flavors
                </button>
                <button className="border-2 border-green-500 text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-all duration-300">
                  Learn More
                </button>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">100% Natural</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Minimal Sugar</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Precision Measured</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="relative mx-auto w-80 h-80 rounded-full bg-gradient-to-br from-green-200 to-green-300 flex items-center justify-center transform hover:rotate-6 transition-transform duration-500">
                <div className="w-64 h-64 rounded-full bg-gradient-to-b from-green-400 to-green-600 flex items-center justify-center shadow-2xl">
                  <div className="text-white text-6xl">🥤</div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-green-400 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-300 rounded-full animate-bounce delay-300"></div>
                <div className="absolute top-1/4 -right-4 w-3 h-3 bg-green-500 rounded-full animate-bounce delay-700"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Healthometer?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The perfect blend of nutrition tracking and pure vegetable goodness, 
              designed for health-conscious individuals who want precision in their wellness journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                  activeFeature === index
                    ? 'border-green-500 bg-green-50 shadow-lg transform -translate-y-1'
                    : 'border-gray-200 hover:border-green-300'
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <div className="text-white text-xl">
                    {index === 0 ? '📏' : index === 1 ? '🥕' : index === 2 ? '🌈' : '⭐'}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Juice Varieties</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each bottle features precision measuring lines and contains pure, 
              minimally processed vegetable nutrition with the lowest sugar content possible.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {juiceTypes.map((juice, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
                <div className={`w-16 h-16 ${juice.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <div className="text-white text-2xl">🥤</div>
                </div>
                <h3 className="text-lg font-semibold text-center mb-2">{juice.name}</h3>
                <p className="text-gray-600 text-center text-sm mb-4">{juice.description}</p>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full ${juice.color} transform scale-x-0 hover:scale-x-100 transition-transform duration-500`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section id="signup" className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="text-4xl mb-4">📧</div>
            <h2 className="text-4xl font-bold mb-4">Stay Tuned for Launch</h2>
            <p className="text-xl text-green-100 mb-8">
              Be the first to know when Healthometer hits the shelves. 
              Get exclusive early access, special launch offers, and health tips delivered to your inbox.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all"
              />
              <button
                onClick={handleEmailSubmit}
                className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300"
              >
                Stay Tuned
              </button>
            </div>

            {isSubmitted && (
              <div className="bg-green-500 bg-opacity-30 border border-green-300 rounded-lg p-4 mb-4">
                <p className="text-green-100">✅ Success! You'll be notified when we launch.</p>
              </div>
            )}

            <p className="text-green-200 text-sm">
              Join thousands of health enthusiasts already waiting for Healthometer
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="text-2xl">🥬</div>
            <span className="text-xl font-bold">Healthometer</span>
          </div>
          <p className="text-gray-400 mb-4">
            Precision nutrition tracking with pure vegetable goodness
          </p>
          <div className="text-gray-500 text-sm">
            <p>© 2025 Healthometer • Made with 💚 for your health</p>
          </div>
        </div>
      </footer>
    </div>
  );
}