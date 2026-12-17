// github is optional (omit it when the code is not public); stats are facts from each project's own results; never add estimated numbers
export const projectsData = [
  {
    title: 'Safekeep',
    category: 'AI & ML',
    tags: [
      'Python',
      'Flask',
      'React',
      'TypeScript',
      'MongoDB',
      'Ollama',
      'Ethereum'
    ],
    description: 'An AI-powered personal document vault, as a web app and an iOS app. Every upload is scanned for malware with VirusTotal, fingerprinted with SHA-256, compressed and encrypted with AES-256-GCM, and its fingerprint is registered on the Ethereum Sepolia network for integrity checks. EasyOCR (English, Hindi, Marathi) and a local Qwen 2.5 14B model through Ollama then classify the document, pull out dates, amounts and payment links, and write a summary, risk analysis and required actions, with email alerts for bills.',
    github: 'https://github.com/Giridhar-J-28/SafeKeep.git',
    stats: [
      {
        label: 'Encryption',
        value: 'AES-256'
      },
      {
        label: 'Model',
        value: 'Qwen 14B'
      },
      {
        label: 'Integrity',
        value: 'Ethereum'
      }
    ]
  },
  {
    title: 'Recommendation System',
    category: 'AI & ML',
    tags: [
      'Python',
      'scikit-learn',
      'Pandas',
      'NumPy',
      'NLP',
      'FastAPI'
    ],
    description: 'A content-based movie recommender built on the TMDB dataset. It combines genres, keywords, cast, crew and plot overview into NLP features and matches films by cosine similarity, so asking for Avatar returns Guardians of the Galaxy, Interstellar, Star Wars, John Carter and The Matrix. Usable from the command line or through a FastAPI service.',
    github: 'https://github.com/Giridhar-J-28/Movie-Recommendation-System-',
    stats: [
      {
        label: 'Dataset',
        value: 'TMDB'
      },
      {
        label: 'Matching',
        value: 'Cosine'
      },
      {
        label: 'API',
        value: 'FastAPI'
      }
    ]
  },
  {
    title: 'Rice Type Classification',
    category: 'AI & ML',
    tags: [
      'Python',
      'PyTorch',
      'scikit-learn',
      'Pandas',
      'Matplotlib'
    ],
    description: 'A binary classifier built in PyTorch that predicts the variety of a rice grain from 10 shape measurements across 18,000+ samples. Includes data cleaning, feature normalisation, a train/validation/test split, a custom Dataset and DataLoader pipeline, and a compact neural network trained with BCE loss and Adam, achieving 98.75% test accuracy.',
    github: 'https://github.com/Giridhar-J-28/Rice-Classification-using-PyTorch',
    stats: [
      {
        label: 'Test acc.',
        value: '98.75%'
      },
      {
        label: 'Samples',
        value: '18,000+'
      },
      {
        label: 'Features',
        value: '10'
      }
    ]
  },
  {
    title: 'Animal Face Classification',
    category: 'AI & ML',
    tags: [
      'Python',
      'PyTorch',
      'CNN',
      'scikit-learn',
      'Matplotlib'
    ],
    description: 'An image classifier built in PyTorch that sorts animal face photos from the AFHQ dataset into cat, dog or wild. Includes an end-to-end pipeline with image loading, label encoding, resizing to 128×128, a custom Dataset and DataLoader, and a three-block CNN trained with cross-entropy loss and Adam on Apple Silicon (MPS), achieving 94.6% test accuracy.',
    github: 'https://github.com/Giridhar-J-28/Animal-Image-Classification-using-PyTorch',
    stats: [
      {
        label: 'Test acc.',
        value: '94.6%'
      },
      {
        label: 'Classes',
        value: '3'
      },
      {
        label: 'Input',
        value: '128×128'
      }
    ]
  },
  {
    title: 'Byte Bistro RAG',
    category: 'AI & ML',
    tags: [
      'Python',
      'RAG',
      'Ollama',
      'LLM',
      'Evaluation'
    ],
    description: 'A Retrieval-Augmented Generation system built from scratch in Python that answers questions about a fictional cafe\'s employee handbook. The handbook is split into paragraph chunks, embedded with nomic-embed-text, and matched to questions using cosine similarity before being passed to a local qwen3:4b-instruct model. An evaluation script scores retrieval (hit@k, MRR), "I don\'t know" handling and answer correctness with an LLM-as-judge on 47 test questions; measured prompt changes raised overall correctness from 91.5% to 97.9%. Runs fully offline through Ollama.',
    github: 'https://github.com/Giridhar-J-28/Byte-Bistro-RAG',
    stats: [
      {
        label: 'Correct',
        value: '97.9%'
      },
      {
        label: 'Test Qs',
        value: '47'
      },
      {
        label: 'Hit@3',
        value: '1.0'
      }
    ]
  },
  {
    title: 'n8n Weather Bot',
    category: 'Automation',
    tags: [
      'n8n',
      'REST API',
      'Telegram',
      'Docker'
    ],
    description: 'A self-hosted n8n workflow that runs every morning, fetches the live temperature and wind speed for Leeds from the Open-Meteo API, decides whether a coat is needed (below 8°C) with conditional branching, and sends the result to my phone through a Telegram bot. Built to learn workflow automation: triggers, REST APIs, expressions and credentials.',
    github: 'https://github.com/Giridhar-J-28/N8N-Weather-Bot',
    stats: [
      {
        label: 'Runs',
        value: '8:00'
      },
      {
        label: 'Threshold',
        value: '8°C'
      },
      {
        label: 'Alerts',
        value: 'Telegram'
      }
    ]
  },
  {
    title: 'CV Tailoring Bot',
    category: 'Automation',
    tags: [
      'n8n',
      'Ollama',
      'LLM',
      'Telegram',
      'JavaScript'
    ],
    description: 'A Telegram bot that tailors my CV to each job I apply for. I send it a job ad link or paste the description, and an n8n workflow fetches and cleans the page (using its JobPosting JSON-LD data when available), then compares the job with my CV using qwen3:8b running locally through Ollama, so my CV never goes to a cloud AI service. It replies with a match score out of 10, skills to highlight, gaps to address, keywords to mirror and a 120–160 word cover letter paragraph built only from facts in my CV. It is locked to my own chat ID, asks for pasted text when sites block bots, and is exposed to Telegram through an ngrok webhook tunnel.',
    github: 'https://github.com/Giridhar-J-28/N8N-CV-Tailoring-Bot',
    stats: [
      {
        label: 'Model',
        value: 'Qwen3 8B'
      },
      {
        label: 'Runs',
        value: 'Local'
      },
      {
        label: 'Workflow',
        value: 'n8n'
      }
    ]
  },
  {
    title: 'Ubuntu Home Server',
    category: 'Backend / Networking',
    tags: [
      'Ubuntu',
      'CasaOS',
      'Docker',
      'Networking'
    ],
    description: 'A locally hosted Ubuntu server running CasaOS, with services deployed in Docker containers for isolation. It serves static files like HTML, CSS, JavaScript and images on port 3000, and CasaOS provides an easy interface to manage it and reach the portfolio over the local network.',
    stats: [
      {
        label: 'Port',
        value: '3000'
      },
      {
        label: 'OS',
        value: 'Ubuntu'
      },
      {
        label: 'Runtime',
        value: 'Docker'
      }
    ]
  }
];
