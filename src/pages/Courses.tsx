import React, { useState } from 'react';
import { BookOpen, Clock, Users, Star, ChevronRight, Filter, Award, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Courses: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'quran', name: 'Quran Studies' },
    { id: 'arabic', name: 'Arabic Language' },
    { id: 'islamic-studies', name: 'Islamic Studies' },
    { id: 'specialized', name: 'Specialized Programs' }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Complete Quran Memorization (Hifz)',
      category: 'quran',
      level: 'intermediate',
      duration: '2-4 years',
      students: 1250,
      rating: 4.9,
      price: '$199/month',
      image: 'https://images.pexels.com/photos/4348371/pexels-photo-4348371.jpeg',
      description: 'Comprehensive Hifz program with one-on-one instruction, proper Tajweed, and spiritual development.',
      features: ['One-on-one sessions', 'Tajweed mastery', 'Progress tracking', 'Spiritual guidance'],
      instructor: 'Dr. Aisha Rahman',
      certification: true
    },
    {
      id: 2,
      title: 'Arabic Language Mastery',
      category: 'arabic',
      level: 'beginner',
      duration: '12 months',
      students: 2100,
      rating: 4.8,
      price: '$149/month',
      image: 'https://images.pexels.com/photos/5428829/pexels-photo-5428829.jpeg',
      description: 'Master classical and modern Arabic from basics to advanced conversation and literature.',
      features: ['Native speakers', 'Interactive lessons', 'Cultural immersion', 'Grammar mastery'],
      instructor: 'Dr. Omar Hassan',
      certification: true
    },
    {
      id: 3,
      title: 'Islamic Jurisprudence (Fiqh)',
      category: 'islamic-studies',
      level: 'intermediate',
      duration: '18 months',
      students: 850,
      rating: 4.9,
      price: '$179/month',
      image: 'https://images.pexels.com/photos/8078438/pexels-photo-8078438.jpeg',
      description: 'Comprehensive study of Islamic law covering worship, transactions, and contemporary issues.',
      features: ['Classical texts', 'Modern applications', 'Case studies', 'Q&A sessions'],
      instructor: 'Sheikh Dr. Muhammad Al-Hakeem',
      certification: true
    },
    {
      id: 4,
      title: 'Quran with Tajweed',
      category: 'quran',
      level: 'beginner',
      duration: '6 months',
      students: 3200,
      rating: 4.8,
      price: '$99/month',
      image: 'https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg',
      description: 'Learn to recite the Quran beautifully with proper pronunciation and melody.',
      features: ['Audio feedback', 'Pronunciation guide', 'Recitation practice', 'Certificate'],
      instructor: 'Qari Abdullah Mahmud',
      certification: true
    },
    {
      id: 5,
      title: 'Hadith Sciences',
      category: 'islamic-studies',
      level: 'advanced',
      duration: '15 months',
      students: 650,
      rating: 4.9,
      price: '$189/month',
      image: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg',
      description: 'In-depth study of Prophetic traditions including authentication and interpretation.',
      features: ['Classical collections', 'Authentication methods', 'Scholarly analysis', 'Research projects'],
      instructor: 'Dr. Yusuf Al-Madani',
      certification: true
    },
    {
      id: 6,
      title: 'Islamic History & Civilization',
      category: 'islamic-studies',
      level: 'beginner',
      duration: '8 months',
      students: 1800,
      rating: 4.7,
      price: '$129/month',
      image: 'https://images.pexels.com/photos/4348390/pexels-photo-4348390.jpeg',
      description: 'Explore the rich history of Islamic civilization and its contributions to humanity.',
      features: ['Interactive timelines', 'Historical analysis', 'Cultural studies', 'Virtual tours'],
      instructor: 'Dr. Fatima Al-Andalusi',
      certification: true
    },
    {
      id: 7,
      title: 'Islamic Finance & Ethics',
      category: 'specialized',
      level: 'advanced',
      duration: '10 months',
      students: 420,
      rating: 4.8,
      price: '$249/month',
      image: 'https://images.pexels.com/photos/4348371/pexels-photo-4348371.jpeg',
      description: 'Professional certification in Islamic banking, finance, and business ethics.',
      features: ['Industry cases', 'Certification prep', 'Expert mentorship', 'Career guidance'],
      instructor: 'Dr. Ahmad Al-Tijani',
      certification: true
    },
    {
      id: 8,
      title: 'Family & Community Studies',
      category: 'specialized',
      level: 'intermediate',
      duration: '6 months',
      students: 950,
      rating: 4.8,
      price: '$159/month',
      image: 'https://images.pexels.com/photos/4348398/pexels-photo-4348398.jpeg',
      description: 'Islamic guidance for building strong families and contributing to communities.',
      features: ['Practical guidance', 'Case discussions', 'Community projects', 'Counseling'],
      instructor: 'Dr. Khadija Al-Zahra',
      certification: false
    }
  ];

  const filteredCourses = courses.filter(course => {
    const categoryMatch = selectedCategory === 'all' || course.category === selectedCategory;
    const levelMatch = selectedLevel === 'all' || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Courses
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of Islamic education programs designed to 
            deepen your knowledge and strengthen your faith.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filter by:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
              
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {levels.map(level => (
                  <option key={level.id} value={level.id}>{level.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                      {course.level}
                    </span>
                  </div>
                  {course.certification && (
                    <div className="absolute top-4 right-4">
                      <Award className="h-6 w-6 text-yellow-400" />
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{course.description}</p>
                  
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()} students</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">What you'll learn:</p>
                    <ul className="grid grid-cols-2 gap-1">
                      {course.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs text-gray-600">
                          <div className="h-1.5 w-1.5 bg-emerald-600 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-2xl font-bold text-emerald-600">{course.price}</p>
                      <p className="text-xs text-gray-500">Instructor: {course.instructor}</p>
                    </div>
                    <Link
                      to="/contact"
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors duration-200 flex items-center space-x-2 text-sm"
                    >
                      <span>Enroll</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-emerald-800 to-emerald-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Can't Find the Right Course?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Contact our academic advisors for personalized course recommendations 
            and custom learning paths tailored to your goals.
          </p>
          <Link
            to="/contact"
            className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Academic Advice
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Courses;