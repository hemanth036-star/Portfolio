'use client'

import { useRef, useState, useEffect } from 'react'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'FinanceInsight - Financial NLP NER System',
    description: 'BERT/FinBERT-based system to extract key entities from financial documents with 92% F1-score. Achieved 30% accuracy improvement through domain-specific optimization.',
    tech: ['BERT', 'FinBERT', 'NLP', 'Python', 'TensorFlow'],
    role: 'AI Intern - Infosys Springboard',
    period: 'Aug 2025 - Oct 2025',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Credit Risk & Loan Default Prediction',
    description: 'Advanced ML model using XGBoost and LightGBM achieving ROC-AUC of 0.97. Implemented SHAP-based interpretability to identify key risk factors for data-driven decision making.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SHAP'],
    role: 'Data Science Project',
    period: '2024 - 2025',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    title: 'Hybrid Movie Recommendation System',
    description: 'Collaborative and content-based filtering engine with cosine similarity and matrix factorization (SVD). Interactive Streamlit application for real-time recommendation visualization.',
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'SQL', 'SVD'],
    role: 'ML Engineering Project',
    period: '2024',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'AI-Based Fruit Freshness & Quality Grading',
    description: 'CNN-based image classification using MobileNetV2 achieving 91% accuracy. Deployed Streamlit prototype for real-time prediction and visualization of fruit quality assessment.',
    tech: ['TensorFlow', 'OpenCV', 'MobileNetV2', 'Streamlit', 'Python'],
    role: 'Computer Vision Project',
    period: '2024',
    color: 'from-orange-500 to-red-500',
  },
]

export default function Projects() {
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
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="relative bg-card border border-border rounded-xl p-6 h-full hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
                {/* Gradient Border */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none rounded-xl`} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground flex-1">{project.title}</h3>
                  </div>

                  <div className="mb-4">
                    <span className={`inline-block text-xs font-semibold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                      {project.role}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{project.period}</p>
                  </div>

                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block px-3 py-1 bg-blue-500/10 text-blue-300 text-xs rounded-full border border-blue-500/20 hover:border-blue-500/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group/btn">
                      <Github size={18} />
                      <span className="text-sm font-medium">Code</span>
                    </button>
                    <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group/btn">
                      <ExternalLink size={18} />
                      <span className="text-sm font-medium">Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
