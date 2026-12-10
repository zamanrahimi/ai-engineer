import who from '../../tutorials/1.introduction/1-what-is-ai-engineer.md?raw'
import journey from '../../tutorials/1.introduction/1.1-ai-journey.md?raw'
import rise from '../../tutorials/1.introduction/2-the-rise-of-ai-engineering.md?raw'
import language from '../../tutorials/1.introduction/3-from-lang-to-larg-lang.md?raw'
import llms from '../../tutorials/1.introduction/4-from-llms-to-foundation-model.md?raw'
import fromFm from '../../tutorials/1.introduction/5-from-fm-to-ai-engineering.md?raw'
import useCases from '../../tutorials/1.introduction/6-fm-use-case.md?raw'
import planning from '../../tutorials/1.introduction/7-plan-ai-applications.md?raw'
import stack from '../../tutorials/1.introduction/8-ai-engineering-stack.md?raw'
import versus from '../../tutorials/1.introduction/9-ai-engineer-vs-ml-engineer.md?raw'
import summary from '../../tutorials/2.ai-foundation-model/1.chapter2_summary.md?raw'
import whatIsFm from '../../tutorials/2.ai-foundation-model/2.what_is_fm_model.md?raw'

export type Topic = {
  id: string
  title: string
  /** The lesson itself. Topics on the roadmap that are not written yet have no body. */
  body?: string
  summary?: string
}

export type Stage = {
  id: string
  title: string
  duration: string
  accent: string
  blurb: string
  topics: Topic[]
}

/** The roadmap, in reading order. Each stage is one card on the home page. */
export const stages: Stage[] = [
  {
    id: 'introduction',
    title: 'Introduction to AI Engineering',
    duration: '1 - 2 weeks',
    accent: '#2f6fed',
    blurb: 'What the role is, where it came from, and what the job is for.',
    topics: [
      {
        id: 'who-is-an-ai-engineer',
        title: 'Who is an AI Engineer',
        body: who,
        summary: 'Builds applications on foundation models and makes them useful in real products.',
      },
      {
        id: 'ai-journey',
        title: 'AI Journey',
        body: journey,
        summary: 'The path from a language model, to a large one, to a foundation model, to the engineering.',
      },
      {
        id: 'the-rise-of-ai-engineering',
        title: 'The Rise of AI Engineering',
        body: rise,
        summary: 'Why companies hire people who put models into apps, not only people who train them.',
      },
      {
        id: 'from-language-models-to-llms',
        title: 'From Language Models to LLMs',
        body: language,
        summary: 'How a model that predicts the next word grew into a large language model.',
      },
      {
        id: 'from-llms-to-foundation-models',
        title: 'From LLMs to Foundation Models',
        body: llms,
        summary: 'What changed when those models started covering more than text.',
      },
      {
        id: 'from-foundation-models-to-ai-engineering',
        title: 'From Foundation Models to AI Engineering',
        body: fromFm,
        summary: 'The step from a general model to an application someone can use.',
      },
      {
        id: 'foundation-model-use-cases',
        title: 'Foundation Model Use Cases',
        body: useCases,
        summary: 'The jobs these models are already doing in products.',
      },
      {
        id: 'planning-ai-applications',
        title: 'Planning AI Applications',
        body: planning,
        summary: 'How to plan a project before writing the first prompt.',
      },
      {
        id: 'the-ai-engineering-stack',
        title: 'The AI Engineering Stack',
        body: stack,
        summary: 'The layers you actually work in, from the model to the product.',
      },
      {
        id: 'ai-engineering-vs-ml-engineering',
        title: 'AI Engineering vs ML Engineering',
        body: versus,
        summary: 'How this role sits next to machine learning and full-stack work.',
      },
    ],
  },
  {
    id: 'foundation-models',
    title: 'Foundation Models',
    duration: '2 - 3 weeks',
    accent: '#7c4dff',
    blurb: 'How the models underneath every AI application are built and tuned.',
    topics: [
      {
        id: 'summary',
        title: 'Summary',
        body: summary,
        summary: 'A short map of training data, modeling, post-training, and sampling.',
      },
      {
        id: 'what-is-a-foundation-model',
        title: 'What Is a Foundation Model',
        body: whatIsFm,
        summary: 'What a foundation model is, and how it is trained, tuned, and sampled.',
      },
    ],
  },
  {
    id: 'programming-fundamentals',
    title: 'Programming Fundamentals',
    duration: '1 - 2 weeks',
    accent: '#1f8a70',
    blurb: 'The code you write every day before any model is involved.',
    topics: [
      { id: 'python-basics', title: 'Python Basics' },
      { id: 'git-and-github', title: 'Git & GitHub' },
      { id: 'oop-concepts', title: 'OOP Concepts' },
      { id: 'sql-basics', title: 'SQL Basics' },
      { id: 'data-structures-and-algorithms', title: 'Data Structures & Algorithms' },
    ],
  },
  {
    id: 'mathematics-for-ai',
    title: 'Mathematics for AI',
    duration: '3 - 4 weeks',
    accent: '#c2410c',
    blurb: 'Enough maths to read a paper and understand why a model behaves the way it does.',
    topics: [
      { id: 'linear-algebra', title: 'Linear Algebra' },
      { id: 'probability', title: 'Probability' },
      { id: 'statistics', title: 'Statistics' },
      { id: 'calculus-basics', title: 'Calculus Basics' },
      { id: 'optimisation-concepts', title: 'Optimisation Concepts' },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    duration: '2 - 4 weeks',
    accent: '#0e7490',
    blurb: 'Loading, cleaning, and looking at data before you model it.',
    topics: [
      { id: 'numpy', title: 'NumPy' },
      { id: 'pandas', title: 'Pandas' },
      { id: 'data-cleaning', title: 'Data Cleaning' },
      { id: 'data-visualisation', title: 'Data Visualisation' },
      { id: 'exploratory-data-analysis', title: 'Exploratory Data Analysis' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    duration: '6 - 8 weeks',
    accent: '#b45309',
    blurb: 'Supervised and unsupervised learning, and how to tell a good model from a bad one.',
    topics: [
      { id: 'supervised-learning', title: 'Supervised Learning' },
      { id: 'unsupervised-learning', title: 'Unsupervised Learning' },
      { id: 'model-evaluation', title: 'Model Evaluation' },
      { id: 'feature-engineering', title: 'Feature Engineering' },
      { id: 'hyperparameter-tuning', title: 'Hyperparameter Tuning' },
      { id: 'scikit-learn', title: 'Scikit-learn' },
    ],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    duration: '6 - 8 weeks',
    accent: '#be123c',
    blurb: 'Neural networks, how they train, and the frameworks that run them.',
    topics: [
      { id: 'neural-networks', title: 'Neural Networks' },
      { id: 'forward-and-backpropagation', title: 'Forward & Backpropagation' },
      { id: 'activation-functions', title: 'Activation Functions' },
      { id: 'loss-functions', title: 'Loss Functions' },
      { id: 'optimizers', title: 'Optimizers' },
      { id: 'tensorflow-and-pytorch', title: 'TensorFlow & PyTorch' },
    ],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    duration: '3 - 5 weeks',
    accent: '#0f766e',
    blurb: 'Working with images, from classical OpenCV to convolutional networks.',
    topics: [
      { id: 'opencv', title: 'OpenCV' },
      { id: 'cnns', title: 'CNNs' },
      { id: 'image-classification', title: 'Image Classification' },
      { id: 'object-detection', title: 'Object Detection' },
      { id: 'segmentation', title: 'Segmentation' },
      { id: 'transfer-learning', title: 'Transfer Learning' },
    ],
  },
  {
    id: 'natural-language-processing',
    title: 'Natural Language Processing',
    duration: '4 - 6 weeks',
    accent: '#4338ca',
    blurb: 'From text preprocessing to the transformer architecture behind modern models.',
    topics: [
      { id: 'text-preprocessing', title: 'Text Preprocessing' },
      { id: 'tokenization', title: 'Tokenization' },
      { id: 'word-embeddings', title: 'Word Embeddings' },
      { id: 'rnn-and-lstm', title: 'RNN & LSTM' },
      { id: 'transformers', title: 'Transformers' },
      { id: 'bert-and-gpt-models', title: 'BERT & GPT Models' },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    duration: '4 - 6 weeks',
    accent: '#9333ea',
    blurb: 'The application layer: prompting, retrieval, fine-tuning, and agents.',
    topics: [
      { id: 'llm-fundamentals', title: 'LLM Fundamentals' },
      { id: 'prompt-engineering', title: 'Prompt Engineering' },
      { id: 'retrieval-augmented-generation', title: 'Retrieval Augmented Generation' },
      { id: 'fine-tuning', title: 'Fine-Tuning' },
      { id: 'embeddings', title: 'Embeddings' },
      { id: 'vector-databases', title: 'Vector Databases' },
      { id: 'ai-agents', title: 'AI Agents' },
      { id: 'multi-agent-systems', title: 'Multi-Agent Systems' },
    ],
  },
  {
    id: 'frameworks-and-tools',
    title: 'AI Frameworks & Tools',
    duration: '2 - 3 weeks',
    accent: '#065f46',
    blurb: 'The libraries and APIs you reach for when building an application.',
    topics: [
      { id: 'langchain', title: 'LangChain' },
      { id: 'langgraph', title: 'LangGraph' },
      { id: 'llamaindex', title: 'LlamaIndex' },
      { id: 'hugging-face', title: 'Hugging Face' },
      { id: 'ollama', title: 'Ollama' },
      { id: 'model-apis', title: 'Model APIs' },
    ],
  },
  {
    id: 'mlops-and-deployment',
    title: 'MLOps & Deployment',
    duration: '4 - 6 weeks',
    accent: '#1d4ed8',
    blurb: 'Getting the thing you built in front of real users, and keeping it running.',
    topics: [
      { id: 'fastapi', title: 'FastAPI' },
      { id: 'streamlit', title: 'Streamlit' },
      { id: 'ci-cd', title: 'CI/CD' },
      { id: 'mlflow', title: 'MLflow' },
      { id: 'model-monitoring', title: 'Model Monitoring' },
      { id: 'cloud-platforms', title: 'Cloud Platforms' },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    duration: 'Most important',
    accent: '#ea580c',
    blurb: 'The part that turns reading into skill. Build these end to end.',
    topics: [
      { id: 'chatbot', title: 'Chatbot' },
      { id: 'image-classification-app', title: 'Image Classification App' },
      { id: 'ai-resume-analyzer', title: 'AI Resume Analyzer' },
      { id: 'rag-application', title: 'RAG Application' },
      { id: 'ai-agent', title: 'AI Agent' },
      { id: 'recommendation-system', title: 'Recommendation System' },
      { id: 'end-to-end-ai-product', title: 'End-to-End AI Product' },
    ],
  },
  {
    id: 'advanced-topics',
    title: 'Advanced Topics',
    duration: 'Ongoing',
    accent: '#334155',
    blurb: 'Where to go once the roadmap above is behind you.',
    topics: [
      { id: 'fine-tuning-llms', title: 'Fine-Tuning LLMs' },
      { id: 'lora-and-qlora', title: 'LoRA & QLoRA' },
      { id: 'reinforcement-learning', title: 'Reinforcement Learning' },
      { id: 'ai-safety', title: 'AI Safety' },
      { id: 'model-quantization', title: 'Model Quantization' },
      { id: 'distributed-training', title: 'Distributed Training' },
    ],
  },
]

/** The chain along the bottom of the roadmap: the order the stages build on each other. */
export const finalGoal = [
  'Python',
  'Maths',
  'Machine Learning',
  'Deep Learning',
  'NLP',
  'Generative AI',
  'AI Agents',
  'MLOps',
  'Deployment',
  'Real-world AI products',
]

export function findStage(stageId?: string): Stage | undefined {
  return stages.find((item) => item.id === stageId)
}

export function findTopic(stage: Stage, topicId?: string): Topic | undefined {
  return stage.topics.find((item) => item.id === topicId)
}

/** Lessons that are written, as opposed to roadmap entries that are still planned. */
export function writtenCount(stage: Stage): number {
  return stage.topics.filter((topic) => topic.body).length
}

export const firstLesson = (() => {
  for (const stage of stages) {
    const topic = stage.topics.find((item) => item.body)
    if (topic) return { stage, topic }
  }
  return { stage: stages[0], topic: stages[0].topics[0] }
})()

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export type Subtopic = { id: string; title: string; level: 2 | 3 }

export function subtopics(markdown?: string): Subtopic[] {
  if (!markdown) return []
  const seen = new Map<string, number>()
  const items: Subtopic[] = []
  for (const line of markdown.split(/\r?\n/)) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const title = match[2].replace(/[*_`]/g, '').trim()
    const base = slug(title) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    items.push({
      id: count ? `${base}-${count + 1}` : base,
      title,
      level: match[1].length as 2 | 3,
    })
  }
  return items
}
