export const SAMPLE_PRESETS = [
  {
    id: 'fullstack',
    name: 'Full Stack Engineer',
    jd: `Senior Full Stack Developer (React / Next.js / Python / FastAPI / AWS)
Requirements:
- 4+ years building responsive web apps with React, Next.js, and TypeScript.
- Strong proficiency in Python, FastAPI, REST APIs, and PostgreSQL.
- Experience with Docker, AWS (ECS, S3, CloudFront), and CI/CD pipelines.
- Deep understanding of web performance, modern UI design systems, and micro-frontend architecture.
- Bonus: LLM integration (LangChain, Groq, OpenAI), Redis caching, and Kubernetes.`,
    resume: `Alex Rivera — Senior Full Stack Software Engineer
Summary:
Full-stack software engineer with 5 years of experience building high-scale cloud-native web applications. Focused on clean architecture, performance optimization, and developer tooling.

Core Skills:
- Frontend: JavaScript (ES6+), TypeScript, React, Next.js, HTML5, CSS3, Tailwind CSS, Redux.
- Backend: Python, FastAPI, Node.js, Express, PostgreSQL, MongoDB, Redis.
- Cloud & DevOps: Docker, AWS (S3, EC2, Lambda), Git, GitHub Actions, Linux.

Experience:
Senior Full Stack Developer @ CloudPeak (2022 - Present)
- Architected and shipped 4 client-facing Next.js applications serving 250k+ monthly active users.
- Built high-performance asynchronous Python FastAPI microservices with sub-50ms p99 latency.
- Led design system migration reducing duplicate CSS across teams by 60%.`,
  },
  {
    id: 'aiml',
    name: 'AI / ML Engineer',
    jd: `Lead AI/ML Engineer — Generative AI & NLP
Requirements:
- Master's or Bachelor's in CS/AI or equivalent industry experience.
- Extensive experience with Python, PyTorch, LangChain, Llama models, and Vector DBs (Chroma, Pinecone).
- Proven track record deploying LLM RAG pipelines, fine-tuning, and prompt optimization.
- Experience with Kubernetes GPU autoscaling, Weights & Biases, vLLM serving, and Kafka streaming.
- Strong knowledge of evaluation metrics, embeddings, and token cost optimization.`,
    resume: `Elena Chen — Machine Learning & GenAI Engineer
Summary:
AI Engineer specializing in Large Language Models (LLMs), RAG architectures, and scalable AI infrastructure.

Technical Skills:
- AI & LLM: PyTorch, Hugging Face, LangChain, Llama 3, OpenAI API, Vector DBs (ChromaDB, Weaviate), RAG.
- Backend & Systems: Python, FastAPI, Docker, PostgreSQL, Redis, React, Next.js, TypeScript.

Selected Projects & Experience:
AI Engineer @ NeuralFlow (2023 - Present)
- Developed production RAG pipeline using LangChain and Llama-3, reducing hallucination by 42%.
- Built vector search retrieval system indexing 1.2M technical documents.`,
  },
];

export const SAMPLE_DEMO_RESULT = {
  overall_match_percentage: 86,
  selection_probability: 'High (Top 12%)',
  experience_match: 'Strong · 4.5 / 5 yrs',
  education_match: 'Meets B.S. CS requirement',
  salary_competitiveness: 'Upper Quartile ($155k–$188k)',
  skills_matched: [
    'Python',
    'PyTorch',
    'LangChain',
    'FastAPI',
    'Docker',
    'PostgreSQL',
    'RAG Pipelines',
    'Vector DBs',
    'OpenAI API',
    'TypeScript',
    'React',
    'Next.js',
  ],
  skills_missing: [
    'Kubernetes Autoscaling',
    'Weights & Biases',
    'Kafka Streaming',
    'vLLM Serving',
  ],
  skills_extra: [
    'Redis Caching',
    'GitHub Actions CI/CD',
    'AWS Lambda',
    'Tailwind CSS',
    'System Design',
  ],
  strength_areas: [
    'Production RAG engineering background with measurable hallucination reduction and high-volume indexing.',
    'Full-stack velocity across Next.js, TypeScript, and async Python FastAPI microservices.',
    'Strong containerization and relational database fundamentals ready for enterprise deployment.',
  ],
  improvement_areas: [
    'Add concrete latency and throughput benchmarks for LLM inference serving (tokens/sec, p99 latency).',
    'Highlight experiment tracking and automated evaluation harnesses (RAGAS, eval suites, or Weights & Biases).',
    'Include orchestration examples covering GPU autoscaling or Kubernetes Helm deployments.',
  ],
  specific_recommendations: [
    'Publish a focused vLLM or Groq benchmark repo demonstrating streaming TTFT and throughput metrics, then link it under Projects.',
    'Add a quantified bullet showing how you evaluate RAG recall@k and faithfulness with automated regression tests.',
    'Document any queue- or event-driven ingestion workflow (Celery, Kafka, or Redis Streams) to close the streaming gap.',
    'Quantify inference cost optimizations (model routing, prompt caching, or quantization) in your top experience entries.',
  ],
  interview_preparation: [
    'How would you scale a multi-tenant RAG service from 100k to 50M documents without hurting p95 retrieval latency?',
    'Compare vLLM continuous batching against standard Hugging Face inference under bursty traffic.',
    'How do you detect and prevent silent prompt regressions when upgrading from an 8B to a 70B model?',
    'Walk through designing a fault-tolerant ingestion pipeline with Kafka or Redis Streams and dead-letter handling.',
  ],
};
