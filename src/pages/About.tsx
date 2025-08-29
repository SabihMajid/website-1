import React from 'react';
import { Users, BookOpen, Globe, Award, Target, Heart, Star, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <BookOpen className="h-8 w-8 text-emerald-600" />,
      title: 'Excellence in Education',
      description: 'Committed to providing the highest quality Islamic education using proven methodologies.'
    },
    {
      icon: <Heart className="h-8 w-8 text-emerald-600" />,
      title: 'Compassionate Learning',
      description: 'Creating a nurturing environment where students feel supported in their spiritual journey.'
    },
    {
      icon: <Globe className="h-8 w-8 text-emerald-600" />,
      title: 'Global Community',
      description: 'Building bridges across cultures while preserving authentic Islamic teachings.'
    },
    {
      icon: <Target className="h-8 w-8 text-emerald-600" />,
      title: 'Practical Application',
      description: 'Ensuring our students can apply Islamic principles in their daily lives.'
    }
  ];

  const faculty = [
    {
      name: 'Sheikh Dr. Muhammad Al-Hakeem',
      title: 'Dean of Islamic Studies',
      qualifications: 'PhD in Islamic Jurisprudence, Al-Azhar University',
      specialization: 'Fiqh, Hadith, and Islamic Law',
      experience: '20+ years',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg'
    },
    {
      name: 'Dr. Aisha Rahman',
      title: 'Head of Quran Department', 
      qualifications: 'PhD in Quranic Sciences, Islamic University of Madinah',
      specialization: 'Tafsir, Tajweed, and Quran Memorization',
      experience: '15+ years',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg'
    },
    {
      name: 'Dr. Omar Hassan',
      title: 'Arabic Language Director',
      qualifications: 'MA in Arabic Literature, Cairo University',
      specialization: 'Classical and Modern Arabic',
      experience: '18+ years', 
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg'
    }
  ];

  const achievements = [
    '25+ Years of Educational Excellence',
    '10,000+ Successful Graduates',
    'Partnerships with Leading Islamic Universities',
    'International Accreditation and Recognition'
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                About Tech Quran Institute
              </h1>
              <p className="text-xl text-emerald-100 leading-relaxed">
                Established with the mission to make authentic Islamic education accessible 
                to Muslims worldwide through innovative online learning platforms.
              </p>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg"
                alt="Islamic Learning"
                className="w-full h-80 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                To provide comprehensive, authentic Islamic education that empowers students 
                to deepen their faith, understand the Quran, and live according to Islamic 
                principles in the modern world.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We strive to bridge the gap between traditional Islamic scholarship and 
                contemporary learning methods, making sacred knowledge accessible to all.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                To become the world's leading online Islamic educational institution, 
                fostering a global community of knowledgeable, practicing Muslims who 
                contribute positively to society.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We envision a world where every Muslim has access to quality Islamic 
                education, regardless of their location or circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our educational philosophy and institutional culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Distinguished Faculty
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn from renowned Islamic scholars and experienced educators who combine 
              traditional knowledge with modern teaching methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faculty.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-emerald-600 font-semibold mb-2">{member.title}</p>
                  <p className="text-sm text-gray-600 mb-3">{member.qualifications}</p>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Specialization:</span> {member.specialization}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Experience:</span> {member.experience}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Recognized excellence in Islamic education and student success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-4 bg-white p-6 rounded-lg shadow-md">
                <Award className="h-8 w-8 text-yellow-600 flex-shrink-0" />
                <span className="text-lg font-semibold text-gray-900">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;