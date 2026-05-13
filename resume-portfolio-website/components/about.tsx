'use client'

import { useEffect, useRef, useState } from 'react'

export default function About() {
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
    <section id="about" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            ref={ref}
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-blue-400 to-blue-600 mb-8 rounded-full" />
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I&apos;m Bobba Hemanth, an Integrated M.Tech student in Business Analytics at VVIT Chennai (CGPA: 8.78/10). 
              With a strong foundation in Python, Machine Learning, and Data Analytics, I&apos;m passionate about building 
              intelligent systems that leverage data to solve real-world problems.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Currently working as an AI Intern at Infosys Springboard, where I designed and deployed a BERT-based 
              Financial NER system achieving 92% F1-score. I specialize in developing predictive models, implementing 
              deep learning solutions, and creating scalable AI applications.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />
                <span className="text-foreground">📍 Chennai, India</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />
                <span className="text-foreground">📧 hemanthchinnu036@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />
                <span className="text-foreground">📱 +91 9014630901</span>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-400 mb-2">92%</div>
                <p className="text-muted-foreground">F1-Score in Financial NER</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-400 mb-2">0.97</div>
                <p className="text-muted-foreground">ROC-AUC in Risk Prediction</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-400 mb-2">91%</div>
                <p className="text-muted-foreground">Accuracy in Vision AI</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-3xl font-bold text-blue-400 mb-2">3+</div>
                <p className="text-muted-foreground">Major AI Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
