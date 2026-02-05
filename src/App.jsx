import { useState, useRef } from 'react'
import { Menu, X, Users, Target, Globe, Briefcase, MapPin, Send, Upload } from 'lucide-react'
import logoImg from './image/amig logo.png'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [cvData, setCvData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    cvText: ''
  })
  const [companyResult, setCompanyResult] = useState('')
  const [cvResult, setCvResult] = useState('')

  const handleInputChange = (e, formType) => {
    const { name, value } = e.target
    if (formType === 'company') {
      setFormData(prev => ({ ...prev, [name]: value }))
    } else {
      setCvData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleCompanySubmit = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      Object.keys(formData).forEach((k) => fd.append(k, formData[k]))
      fd.append('access_key', 'acde7b0b-38fb-43d5-866c-9c249d9dbb15')

      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd,
      })

      const data = await resp.json()
      if (data.success) {
        setCompanyResult('Success!')
        setFormData({ companyName: '', email: '', phone: '', service: '', message: '' })
      } else {
        console.error('Web3Forms error:', data)
        setCompanyResult('Error submitting form')
      }
    } catch (err) {
      console.error('Submit error:', err)
      setCompanyResult('Network error')
    }
  }

  const handleCvSubmit = async (e) => {
    e.preventDefault()
    try {
      if (!cvData.cvText.trim()) {
        setCvResult('Please enter your CV or cover letter')
        return
      }

      const fd = new FormData()
      fd.append('name', cvData.name)
      fd.append('email', cvData.email)
      fd.append('phone', cvData.phone)
      fd.append('position', cvData.position)
      fd.append('message', cvData.cvText)
      fd.append('access_key', 'acde7b0b-38fb-43d5-866c-9c249d9dbb15')

      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd,
      })

      const data = await resp.json()
      if (data.success) {
        setCvResult('Success!')
        setCvData({ name: '', email: '', phone: '', position: '', cvText: '' })
      } else {
        console.error('Web3Forms error:', data)
        setCvResult('Error submitting CV')
      }
    } catch (err) {
      console.error('CV submit error:', err)
      setCvResult('Network error. Please check your connection')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('https://formspree.io/f/xlgwrjnz', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert('Form submitted successfully!');
      setFormData({ companyName: '', email: '', phone: '', service: '', message: '' });
    } else {
      alert('There was a problem with your submission.');
    }
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
              <img src={logoImg} alt="Amig Logo" className="h-10 w-10 rounded-lg" />
            </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-navy-800">Amig International</h1>
                <p className="text-xs text-slate-600">Consultants Ltd</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-navy-600 transition">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-slate-700 hover:text-navy-600 transition">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-slate-700 hover:text-navy-600 transition">About</button>
              <button onClick={() => scrollToSection('jobs')} className="text-slate-700 hover:text-navy-600 transition">Jobs</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-navy-600 transition">Contact</button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-700 hover:text-navy-600"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-slate-700 hover:bg-navy-50 hover:text-navy-600 transition">Home</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-slate-700 hover:bg-navy-50 hover:text-navy-600 transition">Services</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-slate-700 hover:bg-navy-50 hover:text-navy-600 transition">About</button>
              <button onClick={() => scrollToSection('jobs')} className="block w-full text-left px-3 py-2 text-slate-700 hover:bg-navy-50 hover:text-navy-600 transition">Jobs</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-slate-700 hover:bg-navy-50 hover:text-navy-600 transition">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 bg-gradient-to-br from-navy-700 via-navy-600 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Empowering Businesses through Strategic Human Capital
              </h1>
              <p className="text-lg md:text-xl text-navy-100 mb-8">
                Your trusted partner in workforce solutions, connecting talent with opportunity across borders.
              </p>
              <button
                onClick={() => scrollToSection('services')}
                className="bg-white text-navy-700 px-8 py-4 rounded-lg font-semibold hover:bg-navy-50 transition transform hover:scale-105 shadow-lg"
              >
                Explore Opportunities
              </button>
            </div>
            <div className="hidden md:block">
              <div className="bg-navy-500 rounded-lg p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                    <Users className="mx-auto mb-2" size={32} />
                    <p className="text-sm">Expert HR Management</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                    <Target className="mx-auto mb-2" size={32} />
                    <p className="text-sm">Talent Acquisition</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                    <Globe className="mx-auto mb-2" size={32} />
                    <p className="text-sm">Global Placements</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                    <Briefcase className="mx-auto mb-2" size={32} />
                    <p className="text-sm">Career Growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive HR solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="bg-navy-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Users className="text-navy-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-navy-800 mb-4">Human Resource Management</h3>
              <p className="text-slate-600 mb-6">
                Comprehensive staffing solutions including casual, contract, and full-time employment arrangements. We handle all aspects of workforce management to streamline your operations.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Casual staffing solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Contract workforce management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Full-time employee placement</span>
                </li>
              </ul>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="bg-navy-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-navy-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-navy-800 mb-4">Talent Acquisition</h3>
              <p className="text-slate-600 mb-6">
                Expert interviewing and hiring processes designed to identify the perfect candidates for your organization. Our systematic approach ensures quality matches every time.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Professional candidate screening</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Structured interview processes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Skills assessment and verification</span>
                </li>
              </ul>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="bg-navy-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Globe className="text-navy-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-navy-800 mb-4">Job Placements</h3>
              <p className="text-slate-600 mb-6">
                Opening doors to career opportunities both locally and internationally. We connect talented professionals with positions that match their skills and aspirations.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Local job opportunities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>International career placements</span>
                </li>
                <li className="flex items-start">
                  <span className="text-navy-600 mr-2">•</span>
                  <span>Career development support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-6">About Amig International</h2>
              <p className="text-lg text-slate-600 mb-6">
                At Amig International Consultants Ltd, we are dedicated to transforming the way businesses and professionals connect. With years of experience in human resource management, we have built a reputation for excellence and reliability in the staffing industry.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Our commitment to quality staffing solutions sets us apart. We understand that every organization has unique needs, and every professional has distinct career goals. Our personalized approach ensures that we deliver the right talent to the right opportunities.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Whether you are a business seeking top-tier talent or a professional looking for your next career move, Amig International is your trusted partner in achieving success.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-600 mb-2">500+</div>
                  <div className="text-sm text-slate-600">Successful Placements</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-600 mb-2">200+</div>
                  <div className="text-sm text-slate-600">Partner Companies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-navy-600 mb-2">20+</div>
                  <div className="text-sm text-slate-600">Countries Served</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-600 to-navy-800 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-white/20 rounded-full p-2 mr-4 mt-1">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Proven Expertise</h4>
                    <p className="text-navy-100">Years of experience in HR and talent management</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white/20 rounded-full p-2 mr-4 mt-1">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Quality Focus</h4>
                    <p className="text-navy-100">Rigorous screening and matching processes</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white/20 rounded-full p-2 mr-4 mt-1">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Global Reach</h4>
                    <p className="text-navy-100">Local and international opportunities</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white/20 rounded-full p-2 mr-4 mt-1">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Personalized Service</h4>
                    <p className="text-navy-100">Tailored solutions for every client</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Board Preview */}
      <section id="jobs" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4">Current Opportunities</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore available positions and take the next step in your career
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Local Roles */}
            <div>
              <div className="flex items-center mb-6">
                <MapPin className="text-navy-600 mr-2" size={24} />
                <h3 className="text-2xl font-bold text-navy-800">Local Roles</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Senior Accountant</h4>
                    <span className="bg-navy-100 text-navy-700 px-3 py-1 rounded-full text-sm font-medium">Full-time</span>
                  </div>
                  <p className="text-slate-600 mb-3">Leading financial services company</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <MapPin size={16} className="mr-1" />
                    <span>Nairobi, Kenya</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Marketing Manager</h4>
                    <span className="bg-navy-100 text-navy-700 px-3 py-1 rounded-full text-sm font-medium">Contract</span>
                  </div>
                  <p className="text-slate-600 mb-3">Tech startup in e-commerce</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <MapPin size={16} className="mr-1" />
                    <span>Nairobi, Kenya</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Software Developer</h4>
                    <span className="bg-navy-100 text-navy-700 px-3 py-1 rounded-full text-sm font-medium">Full-time</span>
                  </div>
                  <p className="text-slate-600 mb-3">Innovative software solutions company</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <MapPin size={16} className="mr-1" />
                    <span>Nairobi, Kenya</span>
                  </div>
                </div>
              </div>
            </div>

            {/* International Roles */}
            <div>
              <div className="flex items-center mb-6">
                <Globe className="text-navy-600 mr-2" size={24} />
                <h3 className="text-2xl font-bold text-navy-800">International Roles</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Registered Nurse</h4>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Abroad</span>
                  </div>
                  <p className="text-slate-600 mb-3">Healthcare facility in the Middle East</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <Globe size={16} className="mr-1" />
                    <span>Dubai, UAE</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Civil Engineer</h4>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Abroad</span>
                  </div>
                  <p className="text-slate-600 mb-3">Major construction project</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <Globe size={16} className="mr-1" />
                    <span>Doha, Qatar</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-navy-800">Hospitality Manager</h4>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Abroad</span>
                  </div>
                  <p className="text-slate-600 mb-3">5-star hotel chain</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <Globe size={16} className="mr-1" />
                    <span>London, UK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4">Get In Touch</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you are seeking talent or looking for opportunities, we are here to help
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Company Inquiry Form */}
            <div className="bg-slate-50 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <Briefcase className="text-navy-600 mr-3" size={28} />
                <h3 className="text-2xl font-bold text-navy-800">For Companies</h3>
              </div>
              <p className="text-slate-600 mb-6">Looking for quality staffing solutions? Let us know your requirements.</p>
              <form onSubmit={handleCompanySubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange(e, 'company')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange(e, 'company')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="company@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange(e, 'company')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="+254 700 000 000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Service Required</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={(e) => handleInputChange(e, 'company')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    <option value="hr-management">HR Management</option>
                    <option value="talent-acquisition">Talent Acquisition</option>
                    <option value="job-placements">Job Placements</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange(e, 'company')}
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="Tell us about your staffing needs..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-navy-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy-700 transition flex items-center justify-center"
                >
                  <Send size={20} className="mr-2" />
                  Submit Inquiry
                </button>
                <p className={`text-sm mt-2 ${companyResult.includes('Error') || companyResult.includes('problem') ? 'text-red-600' : 'text-green-600'}`}>{companyResult}</p>
              </form>
            </div>

            {/* CV Submission Form */}
            <div className="bg-slate-50 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <Upload className="text-navy-600 mr-3" size={28} />
                <h3 className="text-2xl font-bold text-navy-800">For Job Seekers</h3>
              </div>
              <p className="text-slate-600 mb-6">Submit your CV and let us connect you with the right opportunities.</p>
              <form onSubmit={handleCvSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={cvData.name}
                    onChange={(e) => handleInputChange(e, 'cv')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={cvData.email}
                    onChange={(e) => handleInputChange(e, 'cv')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={cvData.phone}
                    onChange={(e) => handleInputChange(e, 'cv')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="+254 700 000 000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Position of Interest</label>
                  <input
                    type="text"
                    name="position"
                    value={cvData.position}
                    onChange={(e) => handleInputChange(e, 'cv')}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="e.g., Software Developer, Nurse, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">CV or Cover Letter</label>
                  <textarea
                    name="cvText"
                    value={cvData.cvText}
                    onChange={(e) => handleInputChange(e, 'cv')}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-600 focus:border-transparent"
                    placeholder="Paste your CV or cover letter here..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-navy-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy-700 transition flex items-center justify-center"
                >
                  <Send size={20} className="mr-2" />
                  Submit CV
                </button>
                <p className={`text-sm mt-2 ${cvResult.includes('Error') || cvResult.includes('Network') ? 'text-red-600' : 'text-green-600'}`}>{cvResult}</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img src={logoImg} alt="Amig Logo" className="h-10 w-10 rounded-lg" />
                <div className="ml-3">
                  <h3 className="font-bold text-lg">Amig International</h3>
                  <p className="text-xs text-navy-200">Consultants Ltd</p>
                </div>
              </div>
              <p className="text-navy-200 text-sm">
                Your trusted partner in workforce solutions and career development.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-navy-200 text-sm">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition">Home</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition">Services</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition">About Us</button></li>
                <li><button onClick={() => scrollToSection('jobs')} className="hover:text-white transition">Job Board</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-navy-200 text-sm">
                <li>HR Management</li>
                <li>Talent Acquisition</li>
                <li>Job Placements</li>
                <li>Career Consulting</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-navy-200 text-sm">
                <li>Email: amigconsultantsltd@gmail.com</li>
                <li>Phone: +254 715064829 | 0736955001</li>
                <li>Location: Nairobi, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-navy-700 mt-8 pt-8 text-center text-navy-200 text-sm">
            <p>&copy; 2026 Amig International Consultants Ltd. All rights reserved.</p>
            <p className="mt-2 text-xs">Developed by <a href="https://juliedul.site" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">julie</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
