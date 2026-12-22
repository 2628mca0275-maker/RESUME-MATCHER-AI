/**
 * Curated YouTube playlist recommendations + official documentation links
 * and dynamic week-by-week learning roadmap generator for missing skills.
 *
 * Uses YouTube's official playlist search filter (sp=EgIQAw%3D%3D) so every link
 * resolves to real active playlists instead of dead/hallucinated video IDs.
 */

const PLAYLIST_CATALOG = [
  {
    match: ['kubernetes', 'k8s', 'helm', 'autoscaling'],
    creator: 'TechWorld with Nana',
    courseTitle: 'Kubernetes Full Course & Hands-On Labs',
    query: 'TechWorld with Nana Kubernetes full course playlist',
    docsUrl: 'https://kubernetes.io/docs/tutorials/',
    docsLabel: 'Kubernetes Docs',
    estHours: '6–10 hrs',
    level: 'Intermediate',
    focus: 'Pods, Deployments, HPA autoscaling, Services, and Helm charts.',
  },
  {
    match: ['docker', 'container'],
    creator: 'TechWorld with Nana',
    courseTitle: 'Docker Complete Tutorial Playlist',
    query: 'TechWorld with Nana Docker tutorial full course playlist',
    docsUrl: 'https://docs.docker.com/get-started/',
    docsLabel: 'Docker Docs',
    estHours: '3–5 hrs',
    level: 'Beginner → Prod',
    focus: 'Dockerfiles, multi-stage builds, volumes, networking, and Compose.',
  },
  {
    match: ['kafka', 'streaming', 'event'],
    creator: 'freeCodeCamp / Amigoscode',
    courseTitle: 'Apache Kafka Streaming Full Course',
    query: 'Apache Kafka full course beginners to advanced playlist',
    docsUrl: 'https://kafka.apache.org/documentation/',
    docsLabel: 'Apache Kafka Docs',
    estHours: '4–7 hrs',
    level: 'Intermediate',
    focus: 'Producers, consumers, partitions, offsets, and fault-tolerant pipelines.',
  },
  {
    match: ['weights', 'biases', 'wandb', 'w&b', 'tracking', 'mlops'],
    creator: 'Weights & Biases Official',
    courseTitle: 'W&B Experiment Tracking & LLM Evals',
    query: 'Weights and Biases official tutorial playlist ML LLM',
    docsUrl: 'https://docs.wandb.ai/',
    docsLabel: 'W&B Docs',
    estHours: '2–4 hrs',
    level: 'Intermediate',
    focus: 'Experiment runs, sweeps, artifact versioning, and Weave evaluations.',
  },
  {
    match: ['vllm', 'serving', 'inference', 'tensorrt', 'triton'],
    creator: 'AI Engineering Channels',
    courseTitle: 'vLLM & High-Throughput LLM Serving',
    query: 'vLLM tutorial LLM inference serving PagedAttention playlist',
    docsUrl: 'https://docs.vllm.ai/en/latest/',
    docsLabel: 'vLLM Docs',
    estHours: '3–5 hrs',
    level: 'Advanced',
    focus: 'PagedAttention, continuous batching, quantization, and TTFT benchmarking.',
  },
  {
    match: ['langchain', 'langgraph', 'agent', 'rag'],
    creator: 'freeCodeCamp / Patrick Loeber',
    courseTitle: 'LangChain & Production RAG Playlist',
    query: 'LangChain full course RAG agents playlist',
    docsUrl: 'https://python.langchain.com/docs/introduction/',
    docsLabel: 'LangChain Docs',
    estHours: '5–8 hrs',
    level: 'Intermediate',
    focus: 'Retrievers, chunking, structured outputs, tool calling, and RAG evals.',
  },
  {
    match: ['pytorch', 'deep learning', 'neural', 'transformer'],
    creator: 'freeCodeCamp / Andrej Karpathy',
    courseTitle: 'PyTorch & Neural Networks Full Series',
    query: 'freeCodeCamp PyTorch full course playlist',
    docsUrl: 'https://pytorch.org/tutorials/',
    docsLabel: 'PyTorch Tutorials',
    estHours: '8–14 hrs',
    level: 'Intermediate',
    focus: 'Tensors, autograd, training loops, fine-tuning, and GPU optimization.',
  },
  {
    match: ['python'],
    creator: 'Corey Schafer',
    courseTitle: 'Python Programming Mastery Playlist',
    query: 'Corey Schafer Python tutorial playlist',
    docsUrl: 'https://docs.python.org/3/tutorial/',
    docsLabel: 'Python Docs',
    estHours: '6–10 hrs',
    level: 'Beginner → Adv',
    focus: 'Clean Python idioms, typing, async I/O, testing, and packaging.',
  },
  {
    match: ['fastapi', 'rest api', 'backend'],
    creator: 'freeCodeCamp',
    courseTitle: 'FastAPI Full Course & Production APIs',
    query: 'freeCodeCamp FastAPI full course playlist',
    docsUrl: 'https://fastapi.tiangolo.com/tutorial/',
    docsLabel: 'FastAPI Docs',
    estHours: '4–6 hrs',
    level: 'Intermediate',
    focus: 'Async endpoints, Pydantic validation, auth, OpenAPI, and testing.',
  },
  {
    match: ['react', 'next.js', 'nextjs', 'frontend'],
    creator: 'Codevolution / Traversy Media',
    courseTitle: 'React & Next.js Full Series',
    query: 'Next.js React full course playlist',
    docsUrl: 'https://nextjs.org/docs',
    docsLabel: 'Next.js Docs',
    estHours: '6–10 hrs',
    level: 'Intermediate',
    focus: 'Components, hooks, SSR/SSG, performance, and state patterns.',
  },
  {
    match: ['typescript'],
    creator: 'Matt Pocock / freeCodeCamp',
    courseTitle: 'TypeScript Mastery Playlist',
    query: 'TypeScript full course beginners to advanced playlist',
    docsUrl: 'https://www.typescriptlang.org/docs/',
    docsLabel: 'TypeScript Docs',
    estHours: '3–5 hrs',
    level: 'Intermediate',
    focus: 'Strict typing, generics, utility types, and inference.',
  },
  {
    match: ['postgres', 'sql', 'database', 'mysql'],
    creator: 'freeCodeCamp',
    courseTitle: 'PostgreSQL & SQL Deep Dive Playlist',
    query: 'freeCodeCamp PostgreSQL SQL full course playlist',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial.html',
    docsLabel: 'PostgreSQL Docs',
    estHours: '4–6 hrs',
    level: 'Beginner → Adv',
    focus: 'Indexes, query plans, transactions, joins, and schema design.',
  },
  {
    match: ['redis', 'cache', 'caching'],
    creator: 'freeCodeCamp / Hussein Nasser',
    courseTitle: 'Redis Caching & Streams Course',
    query: 'Redis crash course full tutorial playlist',
    docsUrl: 'https://redis.io/docs/latest/',
    docsLabel: 'Redis Docs',
    estHours: '2–4 hrs',
    level: 'Intermediate',
    focus: 'Caching strategies, TTL, pub/sub, rate limiting, and Redis Streams.',
  },
  {
    match: ['aws', 'cloud', 'ecs', 's3', 'lambda', 'cloudfront'],
    creator: 'freeCodeCamp / KodeKloud',
    courseTitle: 'AWS Cloud Practitioner & Solutions Course',
    query: 'freeCodeCamp AWS full course playlist',
    docsUrl: 'https://docs.aws.amazon.com/',
    docsLabel: 'AWS Docs',
    estHours: '6–12 hrs',
    level: 'Intermediate',
    focus: 'IAM, VPC, ECS/Lambda compute, S3, CloudFront, and observability.',
  },
  {
    match: ['terraform', 'iac', 'devops', 'ci/cd', 'cicd', 'github actions'],
    creator: 'TechWorld with Nana',
    courseTitle: 'Terraform & CI/CD Pipeline Playlist',
    query: 'TechWorld with Nana Terraform CI CD playlist',
    docsUrl: 'https://developer.hashicorp.com/terraform/docs',
    docsLabel: 'Terraform Docs',
    estHours: '4–6 hrs',
    level: 'Intermediate',
    focus: 'Infrastructure as code, remote state, modules, and automated deploys.',
  },
  {
    match: ['system design', 'architecture', 'microservices'],
    creator: 'ByteByteGo / Gaurav Sen',
    courseTitle: 'System Design Interview Playlist',
    query: 'Gaurav Sen system design playlist',
    docsUrl: 'https://github.com/donnemartin/system-design-primer',
    docsLabel: 'System Design Primer',
    estHours: '6–10 hrs',
    level: 'Intermediate → Adv',
    focus: 'Scalability, queues, caching, sharding, consistency, and trade-offs.',
  },
  {
    match: ['vector', 'pinecone', 'chroma', 'embedding', 'nlp', 'llm', 'genai'],
    creator: 'freeCodeCamp / Krish Naik',
    courseTitle: 'LLM, Embeddings & Vector DB Playlist',
    query: 'Krish Naik LLM vector database RAG playlist',
    docsUrl: 'https://huggingface.co/learn',
    docsLabel: 'Hugging Face Learn',
    estHours: '4–8 hrs',
    level: 'Intermediate',
    focus: 'Semantic search, embeddings, hybrid retrieval, and evaluation metrics.',
  },
];

function youtubePlaylistSearchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&sp=EgIQAw%253D%253D`;
}

/**
 * Returns a tailored playlist & docs recommendation for any missing skill.
 */
export function getPlaylistForSkill(skill) {
  const lower = String(skill || '').toLowerCase();
  const hit = PLAYLIST_CATALOG.find((entry) =>
    entry.match.some((kw) => lower.includes(kw))
  );

  if (hit) {
    return {
      skill,
      creator: hit.creator,
      courseTitle: hit.courseTitle,
      playlistUrl: youtubePlaylistSearchUrl(hit.query),
      docsUrl: hit.docsUrl,
      docsLabel: hit.docsLabel,
      estHours: hit.estHours,
      level: hit.level,
      focus: hit.focus,
      curated: true,
    };
  }

  return {
    skill,
    creator: 'YouTube Curated Playlists',
    courseTitle: `${skill} Full Course & Tutorial Playlist`,
    playlistUrl: youtubePlaylistSearchUrl(`${skill} full course tutorial playlist`),
    docsUrl: `https://www.google.com/search?q=${encodeURIComponent(`${skill} official documentation`)}`,
    docsLabel: 'Search Docs',
    estHours: '3–6 hrs',
    level: 'All Levels',
    focus: `Core concepts, hands-on practice, and real-world project patterns for ${skill}.`,
    curated: false,
  };
}

/**
 * Builds a structured multi-week Learning & Evolution Roadmap from missing skills.
 */
export function buildLearningRoadmap(missingSkills = [], recs = []) {
  const skills = missingSkills.filter(Boolean);

  if (!skills.length) {
    return [
      {
        id: 'phase-1',
        phase: 'Week 1–2',
        title: 'Deepen Strengths & Quantify Impact',
        focus: 'You have zero flagged missing skills—focus on measurable metrics and architecture depth.',
        tasks: [
          'Audit top resume bullets to include concrete numbers (latency, throughput, revenue, or cost saved).',
          recs[0] || 'Publish a concise technical write-up or README showcasing your strongest project.',
        ],
      },
      {
        id: 'phase-2',
        phase: 'Week 3–4',
        title: 'Interview Mastery & System Design',
        focus: 'Prepare crisp stories and trade-off discussions for senior-level interviews.',
        tasks: [
          'Practice mock system design and behavioral STAR stories tied to your flagship role.',
          recs[1] || 'Rehearse explaining failure modes, observability, and scaling decisions.',
        ],
      },
    ];
  }

  const chunkA = skills.slice(0, Math.ceil(skills.length / 2));
  const chunkB = skills.slice(Math.ceil(skills.length / 2));

  const phases = [
    {
      id: 'phase-1',
      phase: 'Week 1–2',
      title: 'Core Foundations',
      focus: `Build solid conceptual grounding in your highest-priority gap${chunkA.length > 1 ? 's' : ''}.`,
      skills: chunkA,
      tasks: [
        ...chunkA.map((s) => `Complete the top recommended playlist for ${s} and take structured notes.`),
        'Build one minimal runnable demo for each concept rather than passively watching.',
      ],
    },
  ];

  if (chunkB.length > 0) {
    phases.push({
      id: 'phase-2',
      phase: 'Week 3–4',
      title: 'Secondary Gaps & Applied Lab',
      focus: 'Expand coverage across remaining required tools and combine them into one workflow.',
      skills: chunkB,
      tasks: [
        ...chunkB.map((s) => `Follow hands-on tutorials for ${s} and integrate it into a local lab setup.`),
        'Connect your Phase 1 and Phase 2 tools in a single GitHub repository with clean architecture.',
      ],
    });
  }

  phases.push({
    id: 'phase-3',
    phase: chunkB.length > 0 ? 'Week 5' : 'Week 3',
    title: 'Portfolio Proof & Benchmarks',
    focus: 'Turn newly learned skills into verifiable proof recruiters immediately trust.',
    skills: skills.slice(0, 3),
    tasks: [
      recs[0] || `Ship a focused mini-project combining ${skills.slice(0, 2).join(' and ')} with clear documentation.`,
      'Capture measurable benchmarks (speed, accuracy, reliability, or cost) in your README.',
    ],
  });

  phases.push({
    id: 'phase-4',
    phase: chunkB.length > 0 ? 'Week 6' : 'Week 4',
    title: 'Resume Upgrade & Interview Evolution',
    focus: 'Translate your growth into higher callback rates and confident interview answers.',
    skills: [],
    tasks: [
      'Update your resume with newly mastered skills and quantified project bullets.',
      recs[1] || 'Re-run your updated resume through Analyze Resume and verify your match score climbs.',
      'Rehearse 2–3 mock technical answers covering trade-offs for every skill gap you closed.',
    ],
  });

  return phases;
}
