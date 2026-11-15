import { FolderGit2, Code } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const projectsData = [
  {
    title: 'Safekeep',
    category: 'AI & ML',
    tags: ['Python', 'React', 'Node.js', 'OCR', 'NLP'],
    description: 'A digital document repository where users can upload PDFs or images such as bills or government notices. The system extracts text, identifies document type, translates it, and generates a concise summary. (Ongoing)',
    github: 'https://github.com/Giridhar-J-28/SafeKeep.git',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(99,102,241,0.2) 100%)',
  },
  {
    title: 'Recommendation System',
    category: 'AI & ML',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'NLP'],
    description: 'A machine learning-based recommendation engine that suggests movies using content-based filtering. Includes data preprocessing, feature extraction, and similarity modeling to generate personalized recommendations from real-world datasets.',
    github: 'https://github.com/Giridhar-J-28/Movie-Recommendation-System-',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(236,72,153,0.2) 100%)',
  },
  {
    title: 'Rice Type Classification',
    category: 'AI & ML',
    tags: ['Python', 'PyTorch', 'scikit-learn', 'Pandas', 'Matplotlib'],
    description: 'A binary classifier built in PyTorch that predicts the variety of a rice grain from 10 shape measurements across 18,000+ samples. Includes data cleaning, feature normalisation, a train/validation/test split, a custom Dataset and DataLoader pipeline, and a compact neural network trained with BCE loss and Adam, achieving 98.75% test accuracy.',
    github: 'https://github.com/Giridhar-J-28',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(20,184,166,0.2) 100%)',
  },
  {
    title: 'Animal Face Classification',
    category: 'AI & ML',
    tags: ['Python', 'PyTorch', 'CNN', 'scikit-learn', 'Matplotlib'],
    description: 'An image classifier built in PyTorch that sorts animal face photos from the AFHQ dataset into cat, dog or wild. Includes an end-to-end pipeline with image loading, label encoding, resizing to 128×128, a custom Dataset and DataLoader, and a three-block CNN trained with cross-entropy loss and Adam on Apple Silicon (MPS), achieving 94.6% test accuracy.',
    github: 'https://github.com/Giridhar-J-28',
    gradient: 'linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(6,182,212,0.2) 100%)',
  },
  {
    title: 'Byte Bistro RAG',
    category: 'AI & ML',
    tags: ['Python', 'RAG', 'Ollama', 'NumPy', 'LLM'],
    description: 'A Retrieval-Augmented Generation system built from scratch in Python that answers questions about a fictional cafe\'s employee handbook. The handbook is split into paragraph chunks, embedded with nomic-embed-text, and matched to questions using cosine similarity before being passed to a local qwen3 model to generate answers. Runs fully offline through Ollama, with no API keys or cloud services.',
    github: 'https://github.com/Giridhar-J-28/Byte-Bistro-RAG',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.2) 0%, rgba(239,68,68,0.2) 100%)',
  },
  {
    title: 'Python Local HTTP Server',
    category: 'Backend / Networking',
    tags: ['Python 3', 'HTTP', 'CasaOS', 'Networking'],
    description: 'A Python-based HTTP server** hosted on CasaOS and running in a Docker container** for isolated deployment. It listens on port 3000, handles HTTP requests, and serves static files like HTML, CSS, JavaScript, and images. CasaOS provides an easy interface to manage and access the portfolio over the local network.',
    github: 'https://github.com/Giridhar-J-28',
    gradient: 'linear-gradient(135deg, rgba(234,179,8,0.2) 0%, rgba(249,115,22,0.2) 100%)',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Code size={16} style={{ color: 'var(--accent-1)' }} />
            My Creations
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Projects grid */}
        <div className="projects-grid">
          {projectsData.map(({ title, category, tags, description, github, gradient }) => (
            <div key={title} className="project-card">
              {/* Cover graphic */}
              <div className="project-cover" style={{ background: gradient }}>
                <div className="project-cover-overlay">
                  <a href={github} target="_blank" rel="noopener noreferrer" className="project-link-btn github" aria-label="GitHub">
                    <GithubIcon size={20} />
                  </a>
                </div>
                <div className="project-icon-wrap">
                  <FolderGit2 size={32} style={{ color: 'var(--accent-1)' }} />
                </div>
              </div>

              {/* Info */}
              <div className="project-body">
                <div className="project-category">{category}</div>
                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{description}</p>

                <div className="project-tags">
                  {tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
