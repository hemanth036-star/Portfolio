'use client'

import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary/50 border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Bobba Hemanth</h3>
            <p className="text-muted-foreground text-sm">
              AI/ML Engineer & Data Scientist building intelligent solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-muted-foreground hover:text-blue-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-muted-foreground hover:text-blue-400 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                  Resume <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/bobba-hemanth-109ab0381" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                  LinkedIn <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-400 transition-colors flex items-center gap-2">
                  GitHub <ExternalLink size={14} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/bobba-hemanth-109ab0381" target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary border border-border rounded-lg text-muted-foreground hover:text-blue-400 hover:border-blue-500/50 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-secondary border border-border rounded-lg text-muted-foreground hover:text-blue-400 hover:border-blue-500/50 transition-all">
                <Github size={20} />
              </a>
              <a href="mailto:hemanthchinnu036@gmail.com" className="p-2 bg-secondary border border-border rounded-lg text-muted-foreground hover:text-blue-400 hover:border-blue-500/50 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Bobba Hemanth. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Crafted with passion using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
