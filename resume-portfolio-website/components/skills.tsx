'use client'

import { useRef, useState, useEffect } from 'react'

const skillCategories = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'SQL', 'JavaScript', 'Data Structures', 'Algorithms'],
  },
  {
    category: 'Machine Learning & AI',
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'CNNs', 'Transfer Learning', 'NLP', 'Model Evaluation'],
  },
  {
    category: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'EDA', 'Feature Engineering', 'Data Preprocessing'],
  },
  {
    category: 'Computer Vision',
    skills: ['OpenCV', 'MobileNetV2', 'YOLO', 'Image Classification'],
  },
  {
    category: 'Backend & Deployment',
    skills: ['Flask', 'REST APIs', 'Streamlit', 'Docker'],
  },
  {
    category: 'Databases & Tools',
    skills: ['MySQL', 'SQLite', 'Git', 'Linux', 'AWS', 'Power BI'],
  },
]

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Skills</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.category}
              className={`transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${categoryIndex * 100}ms`,
              }}
            >
              <div className="bg-card border border-border rounded-xl p-6 h-full hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
                <h3 className="text-lg font-bold text-foreground mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-blue-500/10 text-blue-300 rounded-lg text-sm font-medium border border-blue-500/20 hover:border-blue-500/50 hover:bg-blue-500/20 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 bg-card border border-border rounded-xl p-8">
          <h3 className="text-2xl font-bold text-foreground mb-6">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-3 h-3 bg-blue-400 rounded-full" />
              <span className="text-muted-foreground">SQL and Relational Databases 101 (IBM Developer Skills Network)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block w-3 h-3 bg-blue-400 rounded-full" />
              <span className="text-muted-foreground">Data Science Training (8-Week Program - Internshala)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
