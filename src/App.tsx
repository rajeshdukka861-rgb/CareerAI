import React, { useState, useEffect, useRef } from 'react';
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Briefcase,
  MapPin,
  Sparkles,
  Plus,
  Send,
  GraduationCap,
  TrendingUp,
  Bot,
  HelpCircle,
  Edit,
  Layers,
  Download,
  Award,
  Check,
  X,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  BookOpen,
  User,
  ExternalLink,
  ChevronRight,
  Clipboard,
  Printer,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
  LogOut,
  Key,
  ShieldCheck,
  Settings,
  Shield,
  Trash2
} from 'lucide-react';

// ==========================================
// PRE-LOADED SAMPLE RESUMES FOR DEMO
// ==========================================
const SAMPLES = {
  rajesh: {
    name: "Rajesh Kumar",
    contact: {
      email: "rajesh.kumar@example.com",
      phone: "+91 98765 43210",
      linkedin: "linkedin.com/in/rajeshkumar-ml"
    },
    education: [
      { degree: "B.Tech in Artificial Intelligence & Machine Learning", institution: "IIT Hyderabad", year: "2024" }
    ],
    skills: ["Python", "PyTorch", "SQL", "Scikit-Learn", "BERT", "NLP", "TensorFlow", "FastAPI", "Git", "Docker"],
    projects: [
      {
        title: "Face Recognition System",
        description: "Developed an end-to-end real-time face recognition system using convolutional neural networks (CNNs) and MTCNN. Optimized inference latency by 40% with ONNX Runtime.",
        technologies: ["Python", "PyTorch", "OpenCV", "ONNX"]
      },
      {
        title: "Review Sentiment Classifier",
        description: "Fine-tuned a BERT-base model for product review sentiment classification, achieving 94% validation accuracy. Integrated via a high-performance FastAPI service.",
        technologies: ["Python", "Transformers", "FastAPI", "Docker"]
      }
    ],
    experience: [
      {
        role: "AI Developer Intern",
        company: "TechCorp Labs",
        duration: "May 2023 - Aug 2023",
        description: "Assisted in training custom computer vision models for automated quality control pipelines. Implemented active learning protocols which decreased data labeling costs by 25%."
      }
    ],
    certifications: ["TensorFlow Developer Certificate", "DeepLearning.AI Specialization"],
    resumeScore: 84,
    atsScore: 88,
    strengths: [
      "Strong practical foundation in Deep Learning frameworks (PyTorch, TensorFlow).",
      "Demonstrated deployment experience using FastAPI and Docker containers.",
      "Meticulous metric-based impact in project descriptions."
    ],
    weaknesses: [
      "Relatively limited formal professional workspace experience (internship-only).",
      "Lacks cloud engineering credentials or experience with major cloud vendors (AWS, GCP).",
      "No continuous integration or continuous deployment (CI/CD) pipelines listed."
    ],
    improvements: [
      "Integrate AWS SageMaker or Google Cloud AI Platform into at least one of your core projects.",
      "Create a GitHub Action CI/CD pipeline to deploy the review classifier container directly to a public cloud.",
      "Add a professional summary at the beginning targeting 'Associate Machine Learning Engineer' roles."
    ]
  },
  priya: {
    name: "Priya Sharma",
    contact: {
      email: "priya.sharma@example.com",
      phone: "+1 (555) 019-2834",
      linkedin: "linkedin.com/in/priyasharma-dev"
    },
    education: [
      { degree: "B.S. in Computer Science", institution: "San Jose State University", year: "2025" }
    ],
    skills: ["React", "TypeScript", "Node.js", "Express", "JavaScript", "Tailwind CSS", "PostgreSQL", "MongoDB", "REST APIs", "Jest"],
    projects: [
      {
        title: "Collaborative Task Board",
        description: "Engineered a real-time Kanban board application featuring drag-and-drop mechanics. Synchronized client states with WebSocket connections, scaling safely to 50 concurrent sessions.",
        technologies: ["React", "Node.js", "WebSockets", "MongoDB"]
      },
      {
        title: "E-Commerce Microservice",
        description: "Authored a transactional order placement engine using Node.js and PostgreSQL. Designed robust table schemas and handled high-throughput concurrency with transactional locks.",
        technologies: ["TypeScript", "Express", "PostgreSQL", "Jest"]
      }
    ],
    experience: [
      {
        role: "Frontend Developer Intern",
        company: "Innovate Web Group",
        duration: "Jun 2024 - Sep 2024",
        description: "Collaborated on building highly accessible design components complying with WCAG 2.1 guidelines. Refactored state managers resulting in a 15% reduction in main-thread frame blocks."
      }
    ],
    certifications: ["AWS Certified Cloud Practitioner"],
    resumeScore: 78,
    atsScore: 82,
    strengths: [
      "Solid knowledge of modern React ecosystem and strong TypeScript proficiency.",
      "Good awareness of backend engineering fundamentals (relational databases, WebSockets).",
      "Active interest in accessibility standards (WCAG 2.1)."
    ],
    weaknesses: [
      "No experience with state management libraries for larger production applications.",
      "Missing automated system deployment and cloud provisioning experience.",
      "Lacks depth in data structures & algorithms optimization metrics."
    ],
    improvements: [
      "Add a continuous testing section showing setup with GitHub Actions and Jest coverage metrics.",
      "Learn and incorporate Redux Toolkit or Zustand in the Kanban board project to showcase advanced state management.",
      "Host the e-commerce microservice on AWS Elastic Beanstalk using Terraform script templates."
    ]
  },
  david: {
    name: "David Chen",
    contact: {
      email: "david.chen@example.com",
      phone: "+1 (415) 883-9912",
      linkedin: "linkedin.com/in/davidchen-analytics"
    },
    education: [
      { degree: "B.A. in Business Administration", institution: "UC Berkeley", year: "2021" }
    ],
    skills: ["SQL", "Tableau", "Excel", "Python", "Pandas", "Matplotlib", "Seaborn", "Statistics", "PowerBI"],
    projects: [
      {
        title: "Customer Churn Dashboard",
        description: "Created comprehensive customer retention reports for a SaaS portfolio. Identified top leading indicators of quarterly contract cancellations, saving $12k in reactive marketing spend.",
        technologies: ["SQL", "Tableau", "Python", "Pandas"]
      },
      {
        title: "Supply Chain Operations Analysis",
        description: "Explored transactional logistics data using Python to locate shipment delays. Formulated route optimization recommendations that cut average delivery delays by 1.8 days.",
        technologies: ["Python", "Pandas", "Seaborn"]
      }
    ],
    experience: [
      {
        role: "Operations Coordinator",
        company: "Logistics Inc",
        duration: "Oct 2021 - Present",
        description: "Supervise carrier relations and daily delivery dispatching spreadsheets. Created custom Excel macro routines that automated reporting, cutting down generation times from 4 hours to 10 minutes."
      }
    ],
    certifications: ["Tableau Desktop Specialist", "Google Data Analytics Certificate"],
    resumeScore: 72,
    atsScore: 74,
    strengths: [
      "Practical operations domain context with proven Excel automation skills.",
      "Strong visual storytelling capability using Tableau and Seaborn/Matplotlib.",
      "Demonstrated financial impact in business retention and process optimization."
    ],
    weaknesses: [
      "Non-traditional engineering background with limited software development exposition.",
      "Absence of machine learning modeling or complex statistical analysis frameworks.",
      "No database server administration or advanced warehousing (Snowflake, BigQuery) on resume."
    ],
    improvements: [
      "Acquire Python-based Machine Learning skills (Scikit-Learn) and showcase basic clustering or prediction models.",
      "Gain hands-on knowledge of cloud data warehouses like Snowflake and highlight complex JOIN/indexing queries.",
      "Write a project demonstrating ETL pipeline automation using Apache Airflow or Prefect."
    ]
  }
};

const SAMPLE_MOCK_DATA: any = {
  rajesh: {
    targetGoalRole: "Become a Senior ML Engineer",
    jobRecommendations: [
      {
        role: "Machine Learning Engineer",
        company: "Google",
        location: "Mountain View, CA",
        matchPercentage: 92,
        requiredSkills: ["Python", "PyTorch", "SQL", "BERT", "Scikit-Learn"],
        matchedSkills: ["Python", "PyTorch", "SQL", "BERT", "Scikit-Learn"],
        description: "Design and implement scalable Deep Learning models. Work on large language model applications and fine-tune state-of-the-art NLP models on custom telemetry datasets.",
        logoLetter: "G"
      },
      {
        role: "Applied AI Researcher",
        company: "Anthropic",
        location: "San Francisco, CA / Remote",
        matchPercentage: 87,
        requiredSkills: ["Python", "PyTorch", "NLP", "LLM Tuning", "Deep Learning"],
        matchedSkills: ["Python", "PyTorch", "NLP"],
        description: "Perform experimental scaling studies on multi-modal language networks. Optimize post-training reinforcement loops (RLHF) and fine-tuning workloads on distributed GPU clusters.",
        logoLetter: "A"
      },
      {
        role: "Data Scientist (Ads)",
        company: "Meta",
        location: "Seattle, WA",
        matchPercentage: 82,
        requiredSkills: ["SQL", "Statistics", "Python", "Tableau", "A/B Testing"],
        matchedSkills: ["SQL", "Python", "Statistics"],
        description: "Analyze user interaction metrics across monetization funnels. Formulate deep statistical analysis models and conduct robust A/B testing protocols to drive layout optimizations.",
        logoLetter: "M"
      }
    ],
    matcherJD: "We are looking for a Machine Learning Engineer who can deploy reliable computer vision models. Required skills include Python, PyTorch, Docker, AWS SageMaker, and Kubernetes. Experience writing clean APIs in FastAPI is highly desired.",
    matcherResult: {
      matchScore: 81,
      matchedSkills: ["Python", "PyTorch", "FastAPI", "Docker"],
      missingSkills: ["AWS SageMaker", "Kubernetes"],
      comparisonPoints: [
        { aspect: "Tech Stack", status: "partial", details: "Excellent match in core deep learning frameworks and REST API structure, but lacks required cloud deployment setups." },
        { aspect: "Experience Level", status: "match", details: "Internship background aligns well with the entry-to-junior requirements specified." },
        { aspect: "Infrastructure Tools", status: "gap", details: "Job requires orchestration tools like Kubernetes and AWS which are entirely absent from candidate profile." }
      ],
      recommendations: [
        "Acquire basic AWS fundamentals and deploy a small container to Amazon ECS.",
        "Read through Kubernetes deployment concepts to understand container scheduling & orchestration."
      ]
    },
    roadmapData: {
      goalRole: "Senior ML Engineer",
      roadmap: [
        {
          phase: "Month 1: Advanced Python & SQL",
          focus: "Master Window Functions & Asyncio",
          details: "Deep-dive into SQL analytical frameworks and high-performance asynchronous Python backend programming.",
          milestones: ["Build a high-throughput mock transaction processor with async Python", "Write 20+ complex multi-table SQL JOIN queries on structured dataset"]
        },
        {
          phase: "Month 2: Deep Learning Ops",
          focus: "Docker, K8s, and MLFlow Basics",
          details: "Learn deployment architectures, containerize workloads, and track experiment metrics efficiently.",
          milestones: ["Dockerize custom PyTorch training loops", "Register model versions in an MLFlow local dashboard instance"]
        },
        {
          phase: "Month 3: Cloud Deployment",
          focus: "AWS SageMaker & CI/CD Pipelines",
          details: "Deploy production models securely and establish continuous integration loops for pipeline checks.",
          milestones: ["Set up a GitHub Actions workflow that executes testing scripts on commit", "Expose a model inference endpoint behind an AWS API Gateway"]
        }
      ],
      learningResources: [
        { topic: "Docker Containers", type: "Documentation", name: "Docker Official Get Started Guide", link: "https://docs.docker.com/get-started/" },
        { topic: "MLFlow Tracking", type: "Course", name: "Databricks: Introduction to MLflow", link: "https://www.databricks.com/learn/training" },
        { topic: "Continuous Integration", type: "Documentation", name: "GitHub Actions Documentation", link: "https://docs.github.com/en/actions" }
      ]
    },
    interviewQuestions: [
      {
        id: "q1",
        type: "Technical",
        question: "Explain the CNN architecture you used in your Face Recognition System project. How did you handle face detection before passing the crops to the classifier?",
        context: "Based on project: Face Recognition System",
        sampleAnswer: "The system utilized MTCNN (Multi-task Cascaded Convolutional Networks) for face detection and alignment. MTCNN works in three stages: P-Net proposes candidate windows, R-Net filters false positives, and O-Net refines bounding box and landmark regression. The aligned crops were then forwarded to a ResNet backbone fine-tuned for facial embeddings, optimized via CosFace loss."
      },
      {
        id: "q2",
        type: "Coding",
        question: "In your BERT Review Sentiment Classifier project, how did you handle long sequences that exceeded the 512 max token limit?",
        context: "Based on project: Review Sentiment Classifier",
        sampleAnswer: "For documents exceeding 512 tokens, we implemented a sliding window approach with a 10% overlap (stride of 51 tokens). Embeddings for each chunk were generated, and a pooling layer (mean pooling) was placed on top of the chunk embeddings before sending them to the final classification head. Alternatively, truncate the middle text as sentiment is heavily skewed towards intro and conclusions."
      },
      {
        id: "q3",
        type: "HR",
        question: "You performed an AI internship at TechCorp Labs. Talk about a time when you disagreed with a senior developer or team lead about an ML approach, and how you resolved it.",
        context: "Based on experience: AI Developer Intern",
        sampleAnswer: "During my internship, there was a discussion about using a highly complex custom Transformer model for a simple object detection task. I advocated for starting with a pre-trained MobileNet-SSD to establish a baseline. I set up a quick 1-day benchmark comparing training times and accuracy, demonstrating that MobileNet achieved 92% of the required metrics at 1/10th the inference cost. The team agreed with the data-driven choice."
      }
    ],
    chatMessages: [
      { sender: "copilot", text: "Hello! I'm your CareerAI Copilot. I've analyzed your active resume and current goal. To hit a 90%+ match rate for ML Engineer positions, we should focus on adding cloud platforms (AWS/GCP), container deployment tools (Docker/Kubernetes), and continuous testing frameworks. Ask me anything!" }
    ]
  },
  priya: {
    targetGoalRole: "Become a Lead Frontend Architect",
    jobRecommendations: [
      {
        role: "Senior Frontend Engineer",
        company: "Vercel",
        location: "Remote",
        matchPercentage: 90,
        requiredSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Web Performance"],
        matchedSkills: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
        description: "Develop cutting-edge UI components for our developer platform. Optimize runtime bundle sizing, drive Next.js App Router architectures, and build highly responsive interactive design systems.",
        logoLetter: "V"
      },
      {
        role: "Full-Stack Software Engineer",
        company: "Stripe",
        location: "San Francisco, CA / Remote",
        matchPercentage: 84,
        requiredSkills: ["TypeScript", "Node.js", "Express", "REST APIs", "React", "PostgreSQL"],
        matchedSkills: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "REST APIs"],
        description: "Design robust checkout microservices and merchant-facing dashboards. Work with relational PostgreSQL schemas, optimize query transactions, and coordinate real-time transaction WebSockets.",
        logoLetter: "S"
      },
      {
        role: "UI Engineer (Accessibility)",
        company: "Microsoft",
        location: "Seattle, WA",
        matchPercentage: 81,
        requiredSkills: ["React", "TypeScript", "WCAG 2.1", "ARIA Specs", "Jest / Testing"],
        matchedSkills: ["React", "TypeScript", "JavaScript", "Jest"],
        description: "Own product accessibility compliance across the Microsoft 365 dashboard suite. Refactor state structures to ensure compatibility with screen readers and assistive tech.",
        logoLetter: "M"
      }
    ],
    matcherJD: "Seeking a Senior Frontend Engineer proficient in React, TypeScript, Next.js, and web optimization metrics. Experience with Tailwind CSS is essential. Candidates should understand continuous integration (CI) workflows, automated unit testing with Jest, and accessibility (WCAG 2.1) guidelines.",
    matcherResult: {
      matchScore: 83,
      matchedSkills: ["React", "TypeScript", "Tailwind CSS", "Jest", "JavaScript"],
      missingSkills: ["Next.js", "WCAG 2.1 Compliance Details"],
      comparisonPoints: [
        { aspect: "Frontend Stack", status: "match", details: "Excellent alignment with core React, TypeScript, and styling utilities like Tailwind." },
        { aspect: "Testing & Integrity", status: "match", details: "Candidate lists automated testing experience using Jest, meeting criteria perfectly." },
        { aspect: "Optimization & Advanced Web", status: "partial", details: "No specific Next.js experience listed on profile, which is highly preferred for core product rendering." }
      ],
      recommendations: [
        "Create a small Next.js App Router project to prove dynamic server-side rendering proficiency.",
        "Add explicit details on your WCAG 2.1 accessibility achievements in your frontend internship description."
      ]
    },
    roadmapData: {
      goalRole: "Lead Frontend Architect",
      roadmap: [
        {
          phase: "Month 1: Server-Side Frameworks & Next.js",
          focus: "Next.js App Router & Server Components",
          details: "Master server-side rendering (SSR), static site generation (SSG), and incremental static regeneration (ISR) within Next.js ecosystem.",
          milestones: ["Build a multi-page SaaS dashboard using Next.js 14", "Implement caching and data-revalidation strategies"]
        },
        {
          phase: "Month 2: Web Performance & Core Web Vitals",
          focus: "Lighthouse Audit, Webpack/Vite Bundle Tuning",
          details: "Deep-dive into rendering optimization, bundle chunk splitting, image optimization techniques, and cumulative layout shift reduction.",
          milestones: ["Reduce bundle size of a React project by 30% using lazy loading", "Achieve 95+ Lighthouse Performance scores on mobile viewports"]
        },
        {
          phase: "Month 3: Advanced Testing & CI/CD",
          focus: "Playwright, Cypress, and GitHub Actions",
          details: "Implement end-to-end testing cycles and write continuous integration testing pipelines for UI safety.",
          milestones: ["Configure a Playwright end-to-end testing suit for Kanban board", "Deploy a preview channel pipeline using GitHub Actions & Vercel"]
        }
      ],
      learningResources: [
        { topic: "Next.js Documentation", type: "Documentation", name: "Next.js Official Learn Platform", link: "https://nextjs.org/learn" },
        { topic: "Web Performance Guide", type: "Book", name: "Addy Osmani: Image Optimization book", link: "https://web.dev/fast/" },
        { topic: "End-to-End Testing", type: "Course", name: "TestingJavaScript.com by Kent C. Dodds", link: "https://testingjavascript.com" }
      ]
    },
    interviewQuestions: [
      {
        id: "q1",
        type: "Technical",
        question: "In your Collaborative Task Board project, how did you manage state sync using WebSockets? What happened when connection dropped?",
        context: "Based on project: Collaborative Task Board",
        sampleAnswer: "The state was managed via a custom React hook wrapping a WebSocket instance. Upon connection loss, we initiated an exponential backoff reconnection protocol. To ensure offline consistency, task edits were buffered in localStorage and synchronized with transactional timestamps once connection was successfully restored."
      },
      {
        id: "q2",
        type: "Coding",
        question: "Explain how you'd optimize the main-thread blocks during drag-and-drop actions on a custom Kanban UI.",
        context: "Based on project: Collaborative Task Board",
        sampleAnswer: "We can optimize drag performance by ensuring we do not trigger React re-renders on the parent list during active moves. We utilize CSS transitions (`transform: translate3d`) powered directly by GPU layering. In React, we can isolate state updates by holding the item coordinates in a ref and only writing to state on drop."
      },
      {
        id: "q3",
        type: "HR",
        question: "You refactored state managers resulting in a 15% reduction in frame blocks at Innovate Web Group. How did you pitch this refactor to management?",
        context: "Based experience: Frontend Developer Intern",
        sampleAnswer: "I presented a visual comparison using Chrome DevTools Performance recording, correlating frame drops with user friction metrics. I proved that a 15% frame block reduction would directly lower bounce rates on the cart page. I secured a 2-day sprint allowance and succeeded in completing the migration safely."
      }
    ],
    chatMessages: [
      { sender: "copilot", text: "Hello Priya! I'm your CareerAI Copilot. To hit your goal of becoming a Lead Frontend Architect, we should prioritize Next.js SSR proficiency, WCAG 2.1 accessibility auditing, and robust end-to-end UI testing frameworks. Ask me anything!" }
    ]
  },
  david: {
    targetGoalRole: "Become a Senior Business Intelligence Director",
    jobRecommendations: [
      {
        role: "Senior BI Engineer",
        company: "Netflix",
        location: "Los Gatos, CA / Remote",
        matchPercentage: 88,
        requiredSkills: ["SQL", "Tableau", "Python", "Data Warehousing (Snowflake)", "ETL"],
        matchedSkills: ["SQL", "Tableau", "Excel", "Python", "Pandas"],
        description: "Design data reporting pipelines for global content delivery teams. Formulate high-performance SQL analytical scripts, design central Tableau schemas, and automate operational data delivery.",
        logoLetter: "N"
      },
      {
        role: "Lead Analytics Scientist",
        company: "Uber",
        location: "San Francisco, CA",
        matchPercentage: 82,
        requiredSkills: ["SQL", "Python", "Pandas", "Matplotlib", "A/B Testing", "BigQuery"],
        matchedSkills: ["SQL", "Python", "Pandas", "Matplotlib", "Seaborn"],
        description: "Drive rider metrics analytics across metropolitan territories. Execute complex multi-table JOINs in Google BigQuery, analyze shipment logs, and present strategic recommendations to city operations teams.",
        logoLetter: "U"
      },
      {
        role: "Data Operations Manager",
        company: "Target Corp",
        location: "Minneapolis, MN / Remote",
        matchPercentage: 80,
        requiredSkills: ["SQL", "PowerBI", "Excel Macros", "Statistics", "Data Governance"],
        matchedSkills: ["SQL", "Excel", "PowerBI", "Statistics"],
        description: "Supervise transactional logistic reporting automation. Drive Excel operational macros migration to cloud-hosted dashboards, aligning warehouse telemetry safely.",
        logoLetter: "T"
      }
    ],
    matcherJD: "We are seeking a Senior Business Intelligence Engineer capable of owning central reporting databases. Required tools: SQL (complex window functions and recursive queries), Python (Pandas/Seaborn), and advanced Tableau dashboarding. Experience with Snowflake, BigQuery, or ETL orchestrations is strongly preferred.",
    matcherResult: {
      matchScore: 78,
      matchedSkills: ["SQL", "Python", "Pandas", "Seaborn", "Tableau", "Excel"],
      missingSkills: ["Snowflake / BigQuery", "ETL Orchestration"],
      comparisonPoints: [
        { aspect: "Analytical Tooling", status: "match", details: "Superior alignment with core visualization dashboards (Tableau) and statistical analysis (Python/Pandas)." },
        { aspect: "Database Capabilities", status: "partial", details: "Excellent SQL foundation, but lacks explicit exposure to enterprise cloud data warehouses like Snowflake or BigQuery." },
        { aspect: "Automation Experience", status: "match", details: "Proven track record of Excel operational automation, reducing report overhead times by over 95%." }
      ],
      recommendations: [
        "Complete a certified Snowflake training course and add a project executing cloud-native data modeling.",
        "Highlight complex analytical SQL window functions directly in your Customer Churn Dashboard project descriptions."
      ]
    },
    roadmapData: {
      goalRole: "Senior BI Director",
      roadmap: [
        {
          phase: "Month 1: Enterprise Data Warehousing",
          focus: "Snowflake & Google BigQuery Architectures",
          details: "Learn cloud data warehouse architectures, star/snowflake schema designs, cluster optimization, and secure data sharing mechanics.",
          milestones: ["Design a central star schema warehouse configuration on Snowflake", "Migrate 2 million legacy transaction rows using COPY INTO scripts"]
        },
        {
          phase: "Month 2: Modern ETL & Data Orchestration",
          focus: "dbt (Data Build Tool) & Apache Airflow",
          details: "Learn how to write SQL-based transformations using dbt, execute automated schema testing, and orchestrate scheduling pipelines using Apache Airflow.",
          milestones: ["Write 15 dbt model transformations on logistic datasets", "Build a nightly DAG in Airflow that scrapes and validates warehouse rows"]
        },
        {
          phase: "Month 3: Advanced Business Metrics & Leadership",
          focus: "KPI Alignment, A/B Testing, & Data Governance",
          details: "Master metrics definition, formulate strict data security standards, execute A/B test analysis, and study executive communication structures.",
          milestones: ["Design a comprehensive executive company health scorecard template", "Evaluate statistical significance for a product layout change using Python stats"]
        }
      ],
      learningResources: [
        { topic: "Snowflake Essentials", type: "Course", name: "Snowflake University: Hands-On Essentials", link: "https://quickstarts.snowflake.com" },
        { topic: "dbt Analytics Engineering", type: "Course", name: "dbt Academy: dbt Fundamentals", link: "https://courses.getdbt.com" },
        { topic: "Data Orchestration", type: "Documentation", name: "Astronomer: Apache Airflow tutorials", link: "https://www.astronomer.io/education" }
      ]
    },
    interviewQuestions: [
      {
        id: "q1",
        type: "Technical",
        question: "Explain how you formulated the Tableau Customer Churn dashboard. How did you define the churn flag parameter dynamically?",
        context: "Based on project: Customer Churn Dashboard",
        sampleAnswer: "The churn flag was formulated dynamically using LOD (Level of Detail) expressions in Tableau. We calculated `{ FIXED [Customer ID] : MAX([Transaction Date]) }` and compared it against the global report date. If the delta exceeded 90 days, the customer was classified as 'Churned'. This parameter was linked to transactional SQL tables via live connector hooks."
      },
      {
        id: "q2",
        type: "Coding",
        question: "Write a SQL query that calculates monthly rolling average revenue per active subscriber.",
        context: "Based on project: Customer Churn Dashboard",
        sampleAnswer: "We utilize window analytical functions:\n`SELECT month, revenue,\nAVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) as rolling_3mo_avg\nFROM subscriber_revenue_summary`"
      },
      {
        id: "q3",
        type: "HR",
        question: "In your Logistics Inc role, you automated spreadsheet workflows saving 4 hours of reporting daily. How did you handle pushback from team members who preferred manual verification?",
        context: "Based on experience: Operations Coordinator",
        sampleAnswer: "I scheduled a 30-minute demo showing them how the automation performed exact parity checks. I positioned the automated macro not as a replacement, but as an assistant that freed up their time for analytical interpretation rather than manual copy-pasting. They appreciated the collaboration and embraced the change."
      }
    ],
    chatMessages: [
      { sender: "copilot", text: "Hello David! I'm your CareerAI Copilot. To transition into a Senior BI Director, we must bridge database gaps by mastering cloud data warehouses (Snowflake/BigQuery), learning modern ETL architectures (dbt/Airflow), and strengthening advanced statistical analysis. Ask me anything!" }
    ]
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analyzer' | 'matcher' | 'roadmap' | 'interview' | 'builder' | 'chat'>('dashboard');
  
  // Resume state
  const [resumeData, setResumeData] = useState<any>(null);
  const [resumeSource, setResumeSource] = useState<string>(""); // '', 'rajesh', 'priya', 'david', 'uploaded', 'pasted', 'builder'
  const [pastedResumeText, setPastedResumeText] = useState<string>("");
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [uploadedFileBase64, setUploadedFileBase64] = useState<string>("");
  
  // Loading & error states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");

  // Job recommendation state
  const [jobRecRole, setJobRecRole] = useState<string>("Machine Learning Engineer");
  const [jobRecLoc, setJobRecLoc] = useState<string>("Remote");
  const [jobRecExp, setJobRecExp] = useState<string>("Entry");
  const [jobRecommendations, setJobRecommendations] = useState<any[]>([]);

  // Matcher state
  const [matcherJD, setMatcherJD] = useState<string>("");
  const [matcherResult, setMatcherResult] = useState<any>(null);

  // Roadmap state
  const [targetGoalRole, setTargetGoalRole] = useState<string>("");
  const [roadmapData, setRoadmapData] = useState<any>(null);

  // Interview prep state
  const [interviewQuestions, setInterviewQuestions] = useState<any[]>([]);
  const [activeQuestionId, setActiveQuestionId] = useState<string>("");
  const [userInterviewAnswer, setUserInterviewAnswer] = useState<string>("");
  const [gradingResult, setGradingResult] = useState<any>(null);
  const [isGrading, setIsGrading] = useState<boolean>(false);

  // Chatbot state
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: "copilot", text: "Hello! I'm your CareerAI Copilot. Load your custom profile, and I will help you formulate technologies strategies, identify certification paths, and optimize resume bullets. Ask me anything!" }
  ]);
  const [chatbotInput, setChatbotInput] = useState<string>("");

  // Resume builder state
  const [builderForm, setBuilderForm] = useState<any>({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    educationDeg: "",
    educationInst: "",
    educationYear: "",
    skillsText: "",
    projectTitle: "",
    projectTech: "",
    projectDesc: "",
    expRole: "",
    expCompany: "",
    expDuration: "",
    expDesc: ""
  });
  const [builderTemplate, setBuilderTemplate] = useState<'slate' | 'teal' | 'high-density'>('slate');

  // Resume view ref for printing
  const resumePrintRef = useRef<HTMLDivElement>(null);

  // User Authentication State
  const [currentUser, setCurrentUser] = useState<any>(() => {
    try {
      const saved = localStorage.getItem('careerai_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState<boolean>(false);

  // Auth form input states
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authConfirmPassword, setAuthConfirmPassword] = useState<string>('');
  const [authFullName, setAuthFullName] = useState<string>('');
  const [authRoleInterest, setAuthRoleInterest] = useState<string>('Software Engineer');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [authNotice, setAuthNotice] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  // Authentication Handlers
  const handleAuthLogin = (emailToUse?: string, passToUse?: string) => {
    const email = (emailToUse || authEmail).trim().toLowerCase();
    const pass = passToUse || authPassword;

    if (!email || !pass) {
      setAuthNotice({ type: 'error', text: 'Please fill in both email address and password.' });
      return;
    }

    // Pre-registered sample profiles login shortcut
    if (email === 'rajesh@example.com' || email === 'rajesh.kumar@example.com') {
      const userObj = {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@example.com',
        role: 'AI / Machine Learning Engineer',
        memberSince: 'Jan 2025',
        isPro: true,
        avatarBg: 'bg-emerald-600',
        resumeKey: 'rajesh'
      };
      saveUserSession(userObj);
      handleSelectSample('rajesh');
      closeAuthModalWithSuccess('Welcome back, Rajesh! Loaded Machine Learning Engineer workspace.');
      return;
    }

    if (email === 'priya@example.com' || email === 'priya.sharma@example.com') {
      const userObj = {
        name: 'Priya Sharma',
        email: 'priya.sharma@example.com',
        role: 'Full-Stack Software Engineer',
        memberSince: 'Mar 2025',
        isPro: true,
        avatarBg: 'bg-indigo-600',
        resumeKey: 'priya'
      };
      saveUserSession(userObj);
      handleSelectSample('priya');
      closeAuthModalWithSuccess('Welcome back, Priya! Loaded Full-Stack Engineer workspace.');
      return;
    }

    if (email === 'david@example.com' || email === 'david.chen@example.com') {
      const userObj = {
        name: 'David Chen',
        email: 'david.chen@example.com',
        role: 'Senior Business Intelligence Specialist',
        memberSince: 'Nov 2024',
        isPro: true,
        avatarBg: 'bg-amber-600',
        resumeKey: 'david'
      };
      saveUserSession(userObj);
      handleSelectSample('david');
      closeAuthModalWithSuccess('Welcome back, David! Loaded Business Intelligence workspace.');
      return;
    }

    // Check custom registered accounts stored in localStorage
    try {
      const registeredStr = localStorage.getItem('careerai_registered_users');
      const registeredList = registeredStr ? JSON.parse(registeredStr) : [];
      const matched = registeredList.find((u: any) => u.email.toLowerCase() === email);

      if (matched) {
        if (matched.password !== pass) {
          setAuthNotice({ type: 'error', text: 'Incorrect password. Please try again or use password recovery.' });
          return;
        }
        const userObj = {
          name: matched.name,
          email: matched.email,
          role: matched.role || 'Career Professional',
          memberSince: matched.joined || '2026',
          isPro: true,
          avatarBg: 'bg-blue-600'
        };
        saveUserSession(userObj);
        closeAuthModalWithSuccess(`Signed in successfully as ${matched.name}!`);
        return;
      }
    } catch (e) {
      console.error(e);
    }

    // Fallback authentication for new custom credentials
    if (pass.length < 6) {
      setAuthNotice({ type: 'error', text: 'Password must be at least 6 characters long.' });
      return;
    }

    const userName = email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const userObj = {
      name: userName || 'Authenticated Professional',
      email: email,
      role: 'Career Professional',
      memberSince: '2026',
      isPro: true,
      avatarBg: 'bg-blue-600'
    };
    saveUserSession(userObj);
    closeAuthModalWithSuccess(`Signed in as ${userObj.name}! Welcome to CareerAI.`);
  };

  const handleAuthRegister = () => {
    if (!authFullName.trim() || !authEmail.trim() || !authPassword) {
      setAuthNotice({ type: 'error', text: 'Please complete all required registration fields.' });
      return;
    }

    if (!authEmail.includes('@') || !authEmail.includes('.')) {
      setAuthNotice({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (authPassword.length < 6) {
      setAuthNotice({ type: 'error', text: 'Password must be at least 6 characters long.' });
      return;
    }

    if (authPassword !== authConfirmPassword) {
      setAuthNotice({ type: 'error', text: 'Passwords do not match. Please verify.' });
      return;
    }

    const newUser = {
      name: authFullName.trim(),
      email: authEmail.trim().toLowerCase(),
      password: authPassword,
      role: authRoleInterest,
      joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    // Save to local user registry
    try {
      const registeredStr = localStorage.getItem('careerai_registered_users');
      const registeredList = registeredStr ? JSON.parse(registeredStr) : [];
      registeredList.push(newUser);
      localStorage.setItem('careerai_registered_users', JSON.stringify(registeredList));
    } catch (e) {
      console.error(e);
    }

    const userObj = {
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      memberSince: newUser.joined,
      isPro: true,
      avatarBg: 'bg-[#0284C7]'
    };

    saveUserSession(userObj);
    closeAuthModalWithSuccess(`Account created successfully! Welcome to CareerAI, ${newUser.name}.`);
  };

  const handleAuthReset = () => {
    if (!authEmail.includes('@')) {
      setAuthNotice({ type: 'error', text: 'Please provide a valid registered email address.' });
      return;
    }
    setAuthNotice({
      type: 'success',
      text: `Password reset verification link sent to ${authEmail}. Please check your inbox.`
    });
    setTimeout(() => {
      setAuthMode('login');
      setAuthNotice(null);
    }, 2500);
  };

  const saveUserSession = (userObj: any) => {
    setCurrentUser(userObj);
    if (rememberMe) {
      try {
        localStorage.setItem('careerai_user', JSON.stringify(userObj));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const closeAuthModalWithSuccess = (msg: string) => {
    setIsAuthModalOpen(false);
    setAuthEmail('');
    setAuthPassword('');
    setAuthConfirmPassword('');
    setAuthFullName('');
    setAuthNotice(null);
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setIsUserMenuOpen(false);
    try {
      localStorage.removeItem('careerai_user');
    } catch (e) {
      console.error(e);
    }
    setSuccessMsg('Signed out safely from your session.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Synchronize builder form when the loaded resume changes
  useEffect(() => {
    if (resumeData) {
      setBuilderForm({
        name: resumeData.name || "",
        email: resumeData.contact?.email || "",
        phone: resumeData.contact?.phone || "",
        linkedin: resumeData.contact?.linkedin || "",
        educationDeg: resumeData.education?.[0]?.degree || "",
        educationInst: resumeData.education?.[0]?.institution || "",
        educationYear: resumeData.education?.[0]?.year || "",
        skillsText: (resumeData.skills || []).join(", "),
        projectTitle: resumeData.projects?.[0]?.title || "",
        projectTech: (resumeData.projects?.[0]?.technologies || []).join(", "),
        projectDesc: resumeData.projects?.[0]?.description || "",
        expRole: resumeData.experience?.[0]?.role || "",
        expCompany: resumeData.experience?.[0]?.company || "",
        expDuration: resumeData.experience?.[0]?.duration || "",
        expDesc: resumeData.experience?.[0]?.description || ""
      });
    }
  }, [resumeData]);

  // Warning block displayed when attempting to view tailored features without a loaded resume
  const renderProfileWarning = (tabName: string) => {
    return (
      <div className="max-w-md mx-auto my-12 bg-slate-800/40 border border-slate-700 rounded-xl p-6 text-center space-y-4">
        <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center justify-center mx-auto text-amber-400">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-white">No Active Profile Loaded</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The <span className="text-blue-300 font-semibold">{tabName}</span> tab requires an active resume profile to tailor matching metrics, construct custom learning paths, or generate mock drills.
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors shadow"
          >
            Load / Create Profile
          </button>
          <button
            onClick={() => handleSelectSample('rajesh')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition-colors"
          >
            Use Demo Profile
          </button>
        </div>
      </div>
    );
  };

  // Dynamically personalize profile from custom uploads or drafts
  const initializeCustomProfile = async (parsedProfile: any, source: string) => {
    setResumeData(parsedProfile);
    setResumeSource(source);
    setUploadedFileName("");
    setUploadedFileBase64("");
    setPastedResumeText("");

    // Setup target goal based on extracted details or skills
    const topSkill = parsedProfile.skills?.[0] || "Engineer";
    const guessedGoal = `Become a Lead ${topSkill} Specialist`;
    setTargetGoalRole(guessedGoal);

    // Set other states to null/pending so they load dynamically
    setMatcherJD(`We are looking for a ${topSkill} who can design and deploy reliable systems. Required skills include: ${(parsedProfile.skills || []).slice(0, 5).join(', ')}, Docker, AWS Cloud, and CI/CD pipelines.`);
    setMatcherResult(null);
    setRoadmapData(null);
    setInterviewQuestions([]);
    setActiveQuestionId("");
    setUserInterviewAnswer("");
    setGradingResult(null);

    // Warm up chat messages
    setChatMessages([
      { sender: "copilot", text: `Hello ${parsedProfile.name || 'there'}! I've analyzed your custom resume and established an initial career goal: "${guessedGoal}". You can change this goal in the sidebar. Let's begin by generating a custom 3-month roadmap or mock interview questions tailored to your profile!` }
    ]);

    // Let's dynamically trigger background queries for job recommendation, roadmap, and interview questions on the custom profile!
    setIsLoading(true);
    try {
      setSuccessMsg("Analyzing your profile & generating custom tailored insights...");
      
      // 1. Fetch Job recommendations
      const recsResponse = await fetch('/api/recommend-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: topSkill,
          location: "Remote",
          experienceLevel: "Mid",
          currentSkills: parsedProfile.skills || []
        })
      });
      if (recsResponse.ok) {
        const recsData = await recsResponse.json();
        if (recsData.recommendedJobs) setJobRecommendations(recsData.recommendedJobs);
      }

      // 2. Fetch Skill gap roadmap
      const roadmapResponse = await fetch('/api/skill-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalRole: guessedGoal,
          currentSkills: parsedProfile.skills || []
        })
      });
      if (roadmapResponse.ok) {
        const rmData = await roadmapResponse.json();
        setRoadmapData(rmData);
      }

      // 3. Fetch tailored interview questions
      const interviewResponse = await fetch('/api/interview-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeProfile: {
            skills: parsedProfile.skills,
            projects: parsedProfile.projects,
            experience: parsedProfile.experience
          }
        })
      });
      if (interviewResponse.ok) {
        const ivData = await interviewResponse.json();
        if (ivData.questions && ivData.questions.length > 0) {
          setInterviewQuestions(ivData.questions);
          setActiveQuestionId(ivData.questions[0].id);
        }
      }

      setSuccessMsg("Personalized career workspace fully loaded and customized!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) {
      console.error("Dynamic initialization error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle pre-loaded selection
  const handleSelectSample = (key: 'rajesh' | 'priya' | 'david') => {
    setResumeSource(key);
    setResumeData(SAMPLES[key]);
    setUploadedFileName("");
    setUploadedFileBase64("");
    setPastedResumeText("");
    
    // Set custom pre-populated candidate mock environments!
    const candidateData = SAMPLE_MOCK_DATA[key];
    setTargetGoalRole(candidateData.targetGoalRole);
    setJobRecommendations(candidateData.jobRecommendations);
    setMatcherJD(candidateData.matcherJD);
    setMatcherResult(candidateData.matcherResult);
    setRoadmapData(candidateData.roadmapData);
    setInterviewQuestions(candidateData.interviewQuestions);
    setActiveQuestionId(candidateData.interviewQuestions[0]?.id || "");
    setUserInterviewAnswer("");
    setGradingResult(null);
    setChatMessages(candidateData.chatMessages);
    
    setSuccessMsg(`Loaded sample profile: ${SAMPLES[key].name}`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Handle manual text pasting
  const handleAnalyzePasted = async () => {
    if (!pastedResumeText.trim()) {
      setErrorMsg("Please paste some resume text first.");
      return;
    }
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ textContent: pastedResumeText })
      });
      if (!response.ok) throw new Error("Could not analyze resume. Check your API configuration.");
      const parsed = await response.json();
      await initializeCustomProfile(parsed, "pasted");
      setSuccessMsg("Analyzed pasted text successfully!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle PDF file upload
  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setErrorMsg("Please upload a valid PDF file.");
      return;
    }
    setUploadedFileName(file.name);
    setErrorMsg("");

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setUploadedFileBase64(base64);
      
      // Send base64 to server immediately for analysis
      setIsLoading(true);
      try {
        const response = await fetch('/api/analyze-resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pdfBase64: base64 })
        });
        if (!response.ok) throw new Error("Could not parse PDF. Make sure your server is active and Gemini API Key is configured.");
        const parsed = await response.json();
        await initializeCustomProfile(parsed, "uploaded");
        setSuccessMsg(`Successfully uploaded and analyzed ${file.name}!`);
        setTimeout(() => setSuccessMsg(""), 4000);
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to analyze PDF file.");
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Run Job Recommendation Engine
  const handleRecommendJobs = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/recommend-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: jobRecRole,
          location: jobRecLoc,
          experienceLevel: jobRecExp,
          currentSkills: resumeData?.skills || []
        })
      });
      if (!response.ok) throw new Error("Failed to pull job matches.");
      const parsed = await response.json();
      if (parsed.recommendedJobs) {
        setJobRecommendations(parsed.recommendedJobs);
      }
      setSuccessMsg("Updated job recommendations!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Run Resume vs Job Description Matcher
  const handleMatchJob = async () => {
    if (!matcherJD.trim()) {
      setErrorMsg("Please provide a job description to match against.");
      return;
    }
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/match-job', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeSkills: resumeData?.skills || [],
          resumeExperience: resumeData?.experience || [],
          jobDescription: matcherJD
        })
      });
      if (!response.ok) throw new Error("Failed to compare resume vs job.");
      const parsed = await response.json();
      setMatcherResult(parsed);
      setSuccessMsg("Job match comparison updated!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Run AI Skill Gap Analyzer
  const handleGenerateRoadmap = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/skill-gap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalRole: targetGoalRole,
          currentSkills: resumeData?.skills || []
        })
      });
      if (!response.ok) throw new Error("Failed to create career roadmap.");
      const parsed = await response.json();
      setRoadmapData(parsed);
      setSuccessMsg("Created custom roadmap roadmap!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Run AI Interview Prep question generator
  const handleFetchInterviewQuestions = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/interview-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeProfile: {
            skills: resumeData?.skills,
            projects: resumeData?.projects,
            experience: resumeData?.experience
          }
        })
      });
      if (!response.ok) throw new Error("Failed to generate questions.");
      const parsed = await response.json();
      if (parsed.questions && parsed.questions.length > 0) {
        setInterviewQuestions(parsed.questions);
        setActiveQuestionId(parsed.questions[0].id);
        setUserInterviewAnswer("");
        setGradingResult(null);
      }
      setSuccessMsg("Generated custom interview questions!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Grade user's verbal interview answer
  const handleGradeAnswer = async () => {
    const activeQ = interviewQuestions.find(q => q.id === activeQuestionId);
    if (!activeQ) return;
    if (!userInterviewAnswer.trim()) {
      setErrorMsg("Please type in an answer to submit for grading.");
      return;
    }
    setIsGrading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/grade-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQ.question,
          sampleAnswer: activeQ.sampleAnswer,
          userAnswer: userInterviewAnswer
        })
      });
      if (!response.ok) throw new Error("Failed to grade answer.");
      const parsed = await response.json();
      setGradingResult(parsed);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsGrading(false);
    }
  };

  // Send message to Copilot chatbot
  const handleSendChatMessage = async () => {
    if (!chatbotInput.trim()) return;
    const userMsg = { sender: 'user', text: chatbotInput };
    setChatMessages(prev => [...prev, userMsg]);
    const inputMsg = chatbotInput;
    setChatbotInput("");
    setIsLoading(true);
    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: inputMsg,
          history: chatMessages.slice(-8), // send last 8 messages for context
          resumeProfile: {
            skills: resumeData?.skills,
            projects: resumeData?.projects,
            experience: resumeData?.experience
          }
        })
      });
      if (!response.ok) throw new Error("Chatbot failed to respond.");
      const parsed = await response.json();
      setChatMessages(prev => [...prev, { sender: 'copilot', text: parsed.text }]);
    } catch (err: any) {
      setChatMessages(prev => [...prev, { sender: 'copilot', text: `Failed to connect with copilot: ${err.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // AI Bullet Point Optimizer for the builder form
  const handleEnhanceBullets = async (section: 'project' | 'experience') => {
    const title = section === 'project' ? builderForm.projectTitle : builderForm.expRole;
    const desc = section === 'project' ? builderForm.projectDesc : builderForm.expDesc;
    if (!desc.trim()) {
      setErrorMsg(`Please enter some descriptions for your ${section} first.`);
      return;
    }
    setIsLoading(true);
    setErrorMsg("");
    try {
      const response = await fetch('/api/enhance-resume-bullets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description: desc })
      });
      if (!response.ok) throw new Error("Failed to enhance bullets.");
      const parsed = await response.json();
      if (parsed.enhancedBullets && parsed.enhancedBullets.length > 0) {
        const enhancedText = parsed.enhancedBullets.map((b: string) => `• ${b}`).join('\n');
        setBuilderForm(prev => ({
          ...prev,
          [section === 'project' ? 'projectDesc' : 'expDesc']: enhancedText
        }));
        setSuccessMsg(`Enhanced ${section} description with action verbs & metrics!`);
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Load sample resume candidate data for quick testing
  const handleLoadSampleBuilderData = () => {
    setBuilderForm({
      name: "Alex Morgan",
      email: "alex.morgan@stanford.edu",
      phone: "+1 (555) 382-9102",
      linkedin: "linkedin.com/in/alexmorgan-dev",
      educationDeg: "B.S. Computer Science (AI Track)",
      educationInst: "Stanford University",
      educationYear: "2024",
      skillsText: "React, TypeScript, Python, PyTorch, Node.js, Express, PostgreSQL, Docker, AWS, Tailwind CSS, GraphQL, REST APIs",
      projectTitle: "AI Career Copilot & Resume Optimizer",
      projectTech: "React, Vite, Node.js, Gemini API, Tailwind CSS",
      projectDesc: "• Architected an automated resume scoring engine powered by Gemini AI, increasing interview callbacks by 35%.\n• Designed interactive ATS keyword matcher with real-time feedback and PDF export capabilities.",
      expRole: "Software Engineering Intern",
      expCompany: "Tech ScaleUp Inc.",
      expDuration: "Summer 2023 - Present",
      expDesc: "• Developed scalable microservices in Node.js and TypeScript, handling 50k+ daily API requests.\n• Reduced frontend bundle load times by 40% through code-splitting and asset optimization."
    });
    setSuccessMsg("Loaded sample candidate profile into builder!");
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  // Reset all builder form inputs
  const handleResetBuilderForm = () => {
    setBuilderForm({
      name: "",
      email: "",
      phone: "",
      linkedin: "",
      educationDeg: "",
      educationInst: "",
      educationYear: "",
      skillsText: "",
      projectTitle: "",
      projectTech: "",
      projectDesc: "",
      expRole: "",
      expCompany: "",
      expDuration: "",
      expDesc: ""
    });
    setSuccessMsg("Cleared all draft inputs.");
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  // Compile Builder inputs into main resume data
  const handleSaveBuilderResume = async () => {
    const parsedSkills = builderForm.skillsText
      .split(',')
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0);

    const compiledResume = {
      name: builderForm.name || "Draft Candidate",
      contact: {
        email: builderForm.email,
        phone: builderForm.phone,
        linkedin: builderForm.linkedin
      },
      education: [
        { degree: builderForm.educationDeg, institution: builderForm.educationInst, year: builderForm.educationYear }
      ],
      skills: parsedSkills,
      projects: [
        {
          title: builderForm.projectTitle || "Dynamic Project",
          description: builderForm.projectDesc,
          technologies: builderForm.projectTech.split(',').map((s: string) => s.trim()).filter((s: string) => s.length > 0)
        }
      ],
      experience: [
        {
          role: builderForm.expRole || "Dynamic Role",
          company: builderForm.expCompany || "Dynamic Company",
          duration: builderForm.expDuration,
          description: builderForm.expDesc
        }
      ],
      certifications: ["Custom Developer Certificate"],
      resumeScore: 80, // mid default score for custom draft
      atsScore: 82,
      strengths: ["Custom structure drafted correctly.", "Core skills defined dynamically."],
      weaknesses: ["Requires deep profile analysis to diagnose further optimization."],
      improvements: ["Use the main Analyzer tab to check exact grammar density and industry benchmarks."]
    };

    await initializeCustomProfile(compiledResume, "builder");
    setSuccessMsg("Synchronized builder workspace draft into active copilot session!");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Trigger print dialog for PDF export
  const handlePrintResume = () => {
    window.print();
  };

  // Download resume in formatted Plain Text format (.txt)
  const handleDownloadResumeTXT = () => {
    const name = builderForm.name || resumeData?.name || "Candidate_Resume";
    const email = builderForm.email || resumeData?.contact?.email || "";
    const phone = builderForm.phone || resumeData?.contact?.phone || "";
    const linkedin = builderForm.linkedin || resumeData?.contact?.linkedin || "";
    
    let txt = `${name.toUpperCase()}\n`;
    txt += `Email: ${email} | Phone: ${phone} | LinkedIn: ${linkedin}\n`;
    txt += `====================================================\n\n`;

    txt += `EDUCATION\n`;
    txt += `---------\n`;
    txt += `${builderForm.educationDeg || "Degree"} - ${builderForm.educationInst || "University"} (${builderForm.educationYear || "Year"})\n\n`;

    txt += `TECHNICAL SKILLS\n`;
    txt += `----------------\n`;
    txt += `${builderForm.skillsText || (resumeData?.skills ? resumeData.skills.join(', ') : "")}\n\n`;

    txt += `PROJECTS\n`;
    txt += `--------\n`;
    txt += `${builderForm.projectTitle || "Project Title"} [Tech: ${builderForm.projectTech || "N/A"}]\n`;
    txt += `${builderForm.projectDesc || ""}\n\n`;

    txt += `WORK EXPERIENCE\n`;
    txt += `---------------\n`;
    txt += `${builderForm.expRole || "Role"} at ${builderForm.expCompany || "Company"} (${builderForm.expDuration || "Duration"})\n`;
    txt += `${builderForm.expDesc || ""}\n`;

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `${name.toLowerCase().replace(/\s+/g, '_')}_resume.txt`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSuccessMsg(`Downloaded plain text resume file: ${fileName}`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  // Download resume as a structured JSON file (.json)
  const handleDownloadResumeJSON = () => {
    const name = builderForm.name || resumeData?.name || "Candidate_Resume";
    const exportData = {
      name: builderForm.name || resumeData?.name || "Draft Candidate",
      contact: {
        email: builderForm.email || resumeData?.contact?.email || "",
        phone: builderForm.phone || resumeData?.contact?.phone || "",
        linkedin: builderForm.linkedin || resumeData?.contact?.linkedin || ""
      },
      education: [
        {
          degree: builderForm.educationDeg || (resumeData?.education?.[0]?.degree || ""),
          institution: builderForm.educationInst || (resumeData?.education?.[0]?.institution || ""),
          year: builderForm.educationYear || (resumeData?.education?.[0]?.year || "")
        }
      ],
      skills: builderForm.skillsText ? builderForm.skillsText.split(',').map(s => s.trim()) : (resumeData?.skills || []),
      projects: [
        {
          title: builderForm.projectTitle || (resumeData?.projects?.[0]?.title || ""),
          technologies: builderForm.projectTech ? builderForm.projectTech.split(',').map(s => s.trim()) : (resumeData?.projects?.[0]?.technologies || []),
          description: builderForm.projectDesc || (resumeData?.projects?.[0]?.description || "")
        }
      ],
      experience: [
        {
          role: builderForm.expRole || (resumeData?.experience?.[0]?.role || ""),
          company: builderForm.expCompany || (resumeData?.experience?.[0]?.company || ""),
          duration: builderForm.expDuration || (resumeData?.experience?.[0]?.duration || ""),
          description: builderForm.expDesc || (resumeData?.experience?.[0]?.description || "")
        }
      ],
      exportedAt: new Date().toISOString()
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `${name.toLowerCase().replace(/\s+/g, '_')}_resume.json`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSuccessMsg(`Exported JSON resume file: ${fileName}`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  // Download resume as styled standalone HTML file (.html)
  const handleDownloadResumeHTML = () => {
    const name = builderForm.name || resumeData?.name || "Candidate Resume";
    const email = builderForm.email || resumeData?.contact?.email || "";
    const phone = builderForm.phone || resumeData?.contact?.phone || "";
    const linkedin = builderForm.linkedin || resumeData?.contact?.linkedin || "";

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} - Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.5; color: #1e293b; max-width: 800px; margin: 40px auto; padding: 0 20px; background-color: #f8fafc; }
    .resume-card { background: #ffffff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
    h1 { margin: 0 0 5px 0; font-size: 26px; text-transform: uppercase; color: #0f172a; text-align: center; font-weight: 800; letter-spacing: -0.5px; }
    .contact-bar { text-align: center; font-size: 13px; color: #64748b; margin-bottom: 24px; font-family: monospace; border-bottom: 2px solid #3b82f6; padding-bottom: 12px; }
    h2 { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 20px; margin-bottom: 10px; }
    .item-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 2px; }
    .item-title { font-weight: 700; font-size: 14px; color: #0f172a; }
    .item-sub { color: #64748b; font-size: 13px; }
    .item-date { font-family: monospace; font-size: 12px; color: #64748b; }
    p, ul { font-size: 13px; color: #334155; margin-top: 4px; margin-bottom: 8px; white-space: pre-line; }
    .skills-text { font-family: monospace; background: #f1f5f9; padding: 10px; border-radius: 6px; font-size: 12.5px; }
    @media print { body { background: none; margin: 0; padding: 0; } .resume-card { box-shadow: none; border: none; padding: 0; } }
  </style>
</head>
<body>
  <div class="resume-card">
    <h1>${name}</h1>
    <div class="contact-bar">${email} &nbsp;&bull;&nbsp; ${phone} &nbsp;&bull;&nbsp; ${linkedin}</div>

    <h2>Education Details</h2>
    <div class="item-header">
      <div>
        <div class="item-title">${builderForm.educationDeg || "Degree"}</div>
        <div class="item-sub">${builderForm.educationInst || "University / College"}</div>
      </div>
      <div class="item-date">${builderForm.educationYear || "Year"}</div>
    </div>

    <h2>Core Technical Competencies</h2>
    <div class="skills-text">${builderForm.skillsText || "Core technical skills list"}</div>

    <h2>Technical Portfolio Projects</h2>
    <div class="item-header">
      <div class="item-title">${builderForm.projectTitle || "Project Title"}</div>
      <div class="item-date">[${builderForm.projectTech || "Tech Stack"}]</div>
    </div>
    <p>${builderForm.projectDesc || "Project description and metrics."}</p>

    <h2>Professional Work History</h2>
    <div class="item-header">
      <div>
        <span class="item-title">${builderForm.expRole || "Role Title"}</span>
        <span class="item-sub"> &commat; ${builderForm.expCompany || "Company"}</span>
      </div>
      <div class="item-date">${builderForm.expDuration || "Duration"}</div>
    </div>
    <p>${builderForm.expDesc || "Work accomplishments and responsibilities."}</p>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `${name.toLowerCase().replace(/\s+/g, '_')}_resume.html`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSuccessMsg(`Downloaded standalone web resume: ${fileName}`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#0F172A] text-slate-200 font-sans overflow-hidden print:bg-white print:text-black">
      
      {/* HEADER (Hidden in print mode) */}
      <header className="flex items-center justify-between px-6 py-3 bg-[#1E293B] border-b border-slate-700 print:hidden shrink-0" id="app-header">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-blue-500/20">C</div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              CareerAI 
              <span className="text-blue-400 font-normal text-xs px-1.5 py-0.5 border border-blue-400/30 rounded uppercase tracking-wider">Copilot</span>
            </h1>
          </div>
        </div>

        {/* TOP TAB NAV */}
        <nav className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs font-medium">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'dashboard' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('analyzer')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'analyzer' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Resume Analyzer
          </button>
          <button
            onClick={() => setActiveTab('matcher')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'matcher' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Job Matcher
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'roadmap' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Skill Roadmap
          </button>
          <button
            onClick={() => setActiveTab('interview')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'interview' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Interview Mock
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'builder' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Resume Builder
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-md transition-all ${activeTab === 'chat' ? 'bg-blue-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Strategic Chat
          </button>
        </nav>

        {/* ACTIVE PROFILE SELECTOR & AUTHENTICATION PORTAL */}
        <div className="flex items-center gap-3 text-sm font-medium relative">
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2.5 bg-slate-800/80 hover:bg-slate-750 border border-slate-700 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
              >
                <div className={`w-7 h-7 ${currentUser.avatarBg || 'bg-blue-600'} rounded-full flex items-center justify-center text-xs text-white font-bold uppercase shadow-sm`}>
                  {currentUser.name ? currentUser.name[0] : "U"}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs text-white font-bold block max-w-[110px] truncate leading-none">
                    {currentUser.name}
                  </span>
                  <span className="text-[9px] text-emerald-400 font-semibold block leading-tight">
                    PRO Member
                  </span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-90' : ''}`} />
              </button>

              {/* USER PROFILE DROPDOWN MENU */}
              {isUserMenuOpen && (
                <div className="absolute right-0 top-12 w-64 bg-[#1E293B] border border-slate-700 shadow-2xl rounded-xl p-3 z-50 text-left space-y-3 animate-fade-in">
                  <div className="pb-2.5 border-b border-slate-700/80">
                    <p className="text-xs font-bold text-white">{currentUser.name}</p>
                    <p className="text-[10.5px] text-slate-400 truncate">{currentUser.email}</p>
                    <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded text-[9.5px] font-mono">
                      <Shield className="w-3 h-3" /> {currentUser.role || 'Career Professional'}
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="px-2 py-1.5 bg-slate-900/60 rounded border border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Active Resume:</span>
                      <span className="text-blue-300 font-bold truncate max-w-[100px]">{resumeData?.name || 'None'}</span>
                    </div>
                    <div className="px-2 py-1.5 bg-slate-900/60 rounded border border-slate-800 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Member Since:</span>
                      <span className="text-slate-300 font-semibold">{currentUser.memberSince || '2026'}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-700/80 flex flex-col gap-1.5">
                    <button
                      onClick={() => { setIsUserMenuOpen(false); setActiveTab('analyzer'); }}
                      className="w-full text-left px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800 rounded flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-400" /> Manage Resume Files
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-2.5 py-1.5 text-xs text-red-400 hover:bg-red-500/10 rounded flex items-center gap-2 transition-colors font-bold cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => { setAuthMode('login'); setAuthNotice(null); setIsAuthModalOpen(true); }}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-blue-600/20 flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" /> Sign In / Register
            </button>
          )}
        </div>
      </header>

      {/* FEEDBACK BANNER (Hidden in print mode) */}
      {(errorMsg || successMsg || isLoading) && (
        <div className="bg-[#111827] border-b border-slate-800 px-6 py-2 flex items-center justify-between text-xs print:hidden shrink-0 transition-all">
          <div className="flex items-center gap-2">
            {isLoading && <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin" />}
            {errorMsg && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
            {successMsg && <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />}
            <span className={errorMsg ? "text-red-300 font-medium" : successMsg ? "text-green-300 font-medium" : "text-slate-400"}>
              {isLoading ? "Running career-focused LLM inference workloads..." : errorMsg ? `Error: ${errorMsg}` : successMsg}
            </span>
          </div>
          {errorMsg && (
            <button onClick={() => setErrorMsg("")} className="text-slate-500 hover:text-slate-300">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* MAIN LAYOUT FRAME */}
      <main className="flex flex-1 overflow-hidden print:overflow-visible print:block">
        
        {/* SIDEBAR ASIDE (Hidden in print mode) */}
        <aside className="w-64 bg-[#0F172A] border-r border-slate-800 p-4 flex flex-col gap-5 print:hidden overflow-y-auto shrink-0" id="sidebar-panel">
          
          {/* QUICK DEMO SELECTOR */}
          <div>
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">Load Demo Candidates</h3>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => handleSelectSample('rajesh')}
                className={`w-full text-left px-3 py-2 border rounded-md text-xs font-medium transition-all ${resumeSource === 'rajesh' ? 'bg-blue-500/10 border-blue-500 text-blue-300 font-semibold' : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-850 hover:border-slate-600'}`}
              >
                <div className="flex items-center justify-between">
                  <span>Rajesh (ML Eng)</span>
                  <Award className="w-3.5 h-3.5" />
                </div>
              </button>
              <button
                onClick={() => handleSelectSample('priya')}
                className={`w-full text-left px-3 py-2 border rounded-md text-xs font-medium transition-all ${resumeSource === 'priya' ? 'bg-blue-500/10 border-blue-500 text-blue-300 font-semibold' : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-850 hover:border-slate-600'}`}
              >
                <div className="flex items-center justify-between">
                  <span>Priya (Full-Stack)</span>
                  <Layers className="w-3.5 h-3.5" />
                </div>
              </button>
              <button
                onClick={() => handleSelectSample('david')}
                className={`w-full text-left px-3 py-2 border rounded-md text-xs font-medium transition-all ${resumeSource === 'david' ? 'bg-blue-500/10 border-blue-500 text-blue-300 font-semibold' : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-850 hover:border-slate-600'}`}
              >
                <div className="flex items-center justify-between">
                  <span>David (Data Analyst)</span>
                  <TrendingUp className="w-3.5 h-3.5" />
                </div>
              </button>
              {resumeData && (
                <button
                  onClick={() => {
                    setResumeData(null);
                    setResumeSource("");
                    setUploadedFileName("");
                    setUploadedFileBase64("");
                    setPastedResumeText("");
                    setTargetGoalRole("Define Career Goal");
                    setJobRecommendations([]);
                    setMatcherResult(null);
                    setRoadmapData(null);
                    setInterviewQuestions([]);
                    setSuccessMsg("Cleared active profile! You can now start with a completely clean slate.");
                    setTimeout(() => setSuccessMsg(""), 4000);
                  }}
                  className="w-full text-center px-3 py-1.5 border border-dashed border-red-500/30 hover:border-red-500/50 hover:bg-red-500/10 text-red-400 rounded-md text-[10px] font-bold transition-all mt-1.5"
                >
                  Clear Active Profile
                </button>
              )}
            </div>
          </div>

          <div className="h-[1px] bg-slate-800"></div>

          {/* ACTIVE GOAL */}
          <section>
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">Active Career Goal</h3>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-blue-300 font-bold max-w-[130px] truncate">{targetGoalRole.replace('Become a ', '')}</p>
                <button 
                  onClick={() => {
                    const nextGoal = prompt("Update your target role goal:", targetGoalRole);
                    if (nextGoal) setTargetGoalRole(nextGoal);
                  }} 
                  className="text-[9px] text-slate-400 hover:text-blue-300 hover:underline"
                >
                  Edit
                </button>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">
                Profile match score: {resumeData?.atsScore || 70}%
              </p>
              
              <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${resumeData?.atsScore || 70}%` }}></div>
              </div>
              <p className="text-[9px] text-slate-500 mt-1.5">Matches overall market requirements</p>
            </div>
          </section>

          {/* COPILOT MINI CONSOLE CHAT */}
          <section className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 mt-auto flex flex-col gap-2 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Copilot Chat</span>
              </div>
              <button 
                onClick={() => setActiveTab('chat')}
                className="text-[9px] text-blue-400 hover:underline"
              >
                Expand
              </button>
            </div>
            
            <p className="text-[11px] text-slate-300 italic leading-tight line-clamp-3 bg-slate-900/60 p-2 rounded">
              "Based on your profile, I recommend mastering Docker and cloud container workloads to achieve a 90%+ match score."
            </p>
            
            <div className="relative mt-1">
              <input
                type="text"
                placeholder="Ask Copilot..."
                value={chatbotInput}
                onChange={(e) => setChatbotInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 pr-8 text-[10px] text-slate-200 outline-none focus:border-blue-500 transition-colors"
              />
              <button
                onClick={handleSendChatMessage}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-400"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
          </section>
        </aside>

        {/* CONTAINER VIEWPORTS */}
        <div className="flex-1 p-4 overflow-y-auto print:p-0 print:overflow-visible">
          
          {/* ==========================================
              TAB 1: DASHBOARD VIEW
              ========================================== */}
          {activeTab === 'dashboard' && (
            !resumeData ? (
              // PREMIUM ONBOARDING PANEL
              <div className="max-w-4xl mx-auto py-8 px-4 text-left space-y-8 animate-fade-in">
                {/* HERO WELCOME */}
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10.5px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Next-Generation AI Career Copilot
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Accelerate Your Journey with <span className="text-blue-400 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">CareerAI</span>
                  </h1>
                  <p className="max-w-xl mx-auto text-sm text-slate-400 leading-relaxed">
                    Analyze resumes in real-time, diagnose ATS keyword compatibility, generate tailored skill gap roadmaps, and practice mock interviews with interactive grading.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {/* PATHWAY 1: FILE UPLOAD / ANALYZER */}
                  <div className="bg-slate-800/40 border border-slate-700/80 rounded-xl p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500/15 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">Upload Existing Resume</h3>
                        <p className="text-[11px] text-slate-500">Analyze PDF or paste manual text worksheets</p>
                      </div>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Our advanced Gemini NLP parses technical skills, experience metrics, and projects to automatically index your capabilities.
                    </p>

                    <div className="mt-auto pt-2 grid grid-cols-2 gap-2.5">
                      <button 
                        onClick={() => setActiveTab('analyzer')}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg text-center transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" /> Upload PDF
                      </button>
                      <button 
                        onClick={() => setActiveTab('builder')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 text-xs font-bold rounded-lg text-center transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 inline mr-1" /> Create Draft
                      </button>
                    </div>
                  </div>

                  {/* PATHWAY 2: QUICK DEMO SELECTOR */}
                  <div className="bg-slate-800/40 border border-slate-700/80 rounded-xl p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/15 border border-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400">
                        <Play className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">Test-Drive with Demo Profiles</h3>
                        <p className="text-[11px] text-slate-500">Instant setup with structured test credentials</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Explore matching metrics, customized 3-month skill roadmaps, and full-spectrum interview simulators using pre-configured industry profiles.
                    </p>

                    <div className="mt-auto pt-2 grid grid-cols-3 gap-1.5 text-[10.5px]">
                      <button
                        onClick={() => handleSelectSample('rajesh')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 rounded-lg text-center font-bold text-slate-300 transition-all cursor-pointer"
                      >
                        Rajesh (ML)
                      </button>
                      <button
                        onClick={() => handleSelectSample('priya')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 rounded-lg text-center font-bold text-slate-300 transition-all cursor-pointer"
                      >
                        Priya (Web)
                      </button>
                      <button
                        onClick={() => handleSelectSample('david')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 rounded-lg text-center font-bold text-slate-300 transition-all cursor-pointer"
                      >
                        David (Data)
                      </button>
                    </div>
                  </div>
                </div>

                {/* DYNAMIC METRIC OVERVIEW DECORATOR */}
                <div className="bg-[#1E293B]/40 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">
                      No signups required. Standard local session storage is utilized to secure data confidentiality.
                    </p>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-wider bg-slate-800 text-slate-400 px-2.5 py-1 rounded">
                    Offline Sandbox Mode
                  </span>
                </div>
              </div>
            ) : (
              // COMPACT GRID DASHBOARD
              <div className="grid grid-cols-12 gap-4 auto-rows-min content-start animate-fade-in">
                
                {/* SUMMARY HERO CARD */}
                <div className="col-span-12 bg-slate-800/40 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold text-white mb-1">Welcome back, {resumeData?.name || "Candidate"}!</h2>
                    <p className="text-xs text-slate-400">
                      Your resume is set to <span className="text-blue-300 font-semibold">{resumeSource.toUpperCase()}</span>.
                      Target Goal: <span className="text-indigo-300 font-semibold">{targetGoalRole}</span>.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button 
                      onClick={() => setActiveTab('analyzer')} 
                      className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-md text-[11px] font-medium hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
                    >
                      Analyze New Resume
                    </button>
                    <button 
                      onClick={() => setActiveTab('builder')} 
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-[11px] font-medium shadow-sm cursor-pointer"
                    >
                      Builder Workspace
                    </button>
                  </div>
                </div>

                {/* CORE METRICS */}
                <div className="col-span-4 bg-slate-800/40 border border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Resume score</span>
                  <div className="text-4xl font-extrabold text-blue-400">{resumeData?.resumeScore || 80}<span className="text-sm text-slate-500 font-normal">/100</span></div>
                  <div className="flex items-center gap-1 mt-1.5 text-[10px] text-green-400 font-semibold">
                    <span className="px-1.5 py-0.5 bg-green-400/10 rounded">ATS Approved</span>
                  </div>
                </div>

                <div className="col-span-4 bg-slate-800/40 border border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">ATS Compatibility</span>
                  <div className="text-4xl font-extrabold text-emerald-400">{resumeData?.atsScore >= 80 ? "High" : "Medium"}</div>
                  <div className="text-[10px] text-slate-400 mt-1.5 tracking-tight">
                    Score: {resumeData?.atsScore || 70}% Keyword Density
                  </div>
                </div>

                <div className="col-span-4 bg-slate-800/40 border border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Roadmap Progress</span>
                  <div className="text-4xl font-extrabold text-indigo-400">{roadmapData ? "33%" : "0%"}</div>
                  <div className="text-[10px] text-slate-400 mt-1.5 tracking-tight">
                    {roadmapData ? "Phase 1 Active • 2 Pending" : "Generate Roadmap to track"}
                  </div>
                </div>

                {/* INSIGHTS SUGGESTIONS */}
                <div className="col-span-12 bg-slate-800/40 border border-slate-700 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Top AI Resume Insights</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2.5 py-0.5 rounded-full font-bold">
                      {(resumeData?.improvements || []).length} Suggestions
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11.5px]">
                    <div className="bg-slate-900/40 border border-slate-800/60 p-3 rounded-lg">
                      <div className="flex gap-2 mb-1.5">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span className="text-slate-100 font-bold">Extracted Tech Strengths:</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
                        {(resumeData?.strengths || []).slice(0, 2).map((s: string, idx: number) => (
                          <li key={idx} className="leading-snug">{s}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-900/40 border border-slate-800/60 p-3 rounded-lg">
                      <div className="flex gap-2 mb-1.5">
                        <span className="text-amber-400 font-bold">!</span>
                        <span className="text-slate-100 font-bold">Missing & Gaps:</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
                        {(resumeData?.weaknesses || []).slice(0, 2).map((w: string, idx: number) => (
                          <li key={idx} className="leading-snug text-slate-300">{w}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* JOB RECOMMENDATIONS PREVIEW */}
                <div className="col-span-7 bg-[#1E293B]/70 border border-slate-700 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-xs font-bold uppercase text-white tracking-wide">Top AI Job Matches</h2>
                    <button 
                      onClick={() => setActiveTab('matcher')} 
                      className="text-[10px] text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Detailed Matcher <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {jobRecommendations.length > 0 ? (
                      jobRecommendations.slice(0, 2).map((job: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-800/60 rounded-lg border border-slate-700/50 hover:border-blue-500/50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-slate-700 rounded-md flex items-center justify-center font-extrabold text-white text-base shadow-sm">
                              {job.logoLetter || job.role?.[0]}
                            </div>
                            <div className="flex flex-col text-left">
                              <span className="text-xs font-bold text-white">{job.role}</span>
                              <span className="text-[10px] text-slate-400">{job.company} • {job.location}</span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <span className="text-xs font-black text-emerald-400">{job.matchPercentage}% Match</span>
                            <div className="flex gap-1">
                              {(job.matchedSkills || []).slice(0, 2).map((s: string, i: number) => (
                                <span key={i} className="text-[8px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-6 text-center text-xs text-slate-500">
                        No matches computed yet. Set desination role goals to analyze match compatibility.
                      </div>
                    )}
                  </div>
                </div>

                {/* ROADMAP TIMELINE PREVIEW */}
                <div className="col-span-5 bg-[#1E293B]/70 border border-slate-700 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-xs font-bold uppercase text-white tracking-wide">Career Skill Roadmap</h2>
                    <button 
                      onClick={() => setActiveTab('roadmap')} 
                      className="text-[10px] text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      View Timeline <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  {roadmapData?.roadmap ? (
                    <div className="relative pl-3 flex flex-col gap-3.5 border-l border-slate-700/80 ml-2">
                      {roadmapData.roadmap.slice(0, 2).map((step: any, index: number) => (
                        <div key={index} className="relative text-left">
                          <div className={`absolute -left-[1.1rem] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#1E293B] ${index === 0 ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                          <p className="text-[11px] font-bold text-slate-200 leading-tight">{step.phase}</p>
                          <p className="text-[10px] text-slate-400 line-clamp-1">{step.focus}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-6 text-center text-xs text-slate-500">
                      Skill gap roadmap pending generation.
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-700">
                    <div className="bg-slate-800 rounded p-2 text-[10px] text-left">
                      <p className="text-slate-400 font-semibold uppercase text-[8px] mb-1">Suggested Practice question</p>
                      <p className="text-slate-300 line-clamp-1 font-mono">
                        {interviewQuestions[0] ? `"${interviewQuestions[0].question}"` : `"Explain how you manage state and handle connection dropouts in real-time environments."`}
                      </p>
                      <button onClick={() => setActiveTab('interview')} className="mt-1 text-blue-400 font-bold hover:underline inline-flex items-center gap-1 text-[9px] cursor-pointer">
                        Practice Mock Now →
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )
          )}

          {/* ==========================================
              TAB 2: RESUME ANALYZER DETAILED VIEW
              ========================================== */}
          {activeTab === 'analyzer' && (
            <div className="space-y-4 text-left">
              
              {/* INPUT OPTIONS PANEL */}
              <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                <h2 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  Upload or Paste Resume Worksheets
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* PDF DRAG-DROP */}
                  <div className="border-2 border-dashed border-slate-700 rounded-lg p-5 flex flex-col items-center justify-center text-center hover:border-blue-500/50 hover:bg-slate-800/10 transition-all cursor-pointer relative">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handlePdfUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-slate-400 mb-2" />
                    <p className="text-xs font-semibold text-slate-200">Upload PDF Resume File</p>
                    <p className="text-[10px] text-slate-500 mt-1">Maximum size: 5MB</p>
                    {uploadedFileName && (
                      <span className="mt-2 text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30 font-semibold font-mono">
                        {uploadedFileName}
                      </span>
                    )}
                  </div>

                  {/* PASTE TEXTAREA */}
                  <div className="flex flex-col gap-2">
                    <textarea
                      placeholder="Or, paste the raw text contents of your resume directly here..."
                      value={pastedResumeText}
                      onChange={(e) => setPastedResumeText(e.target.value)}
                      className="w-full flex-1 min-h-[90px] bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-blue-500 font-mono"
                    />
                    <button
                      onClick={handleAnalyzePasted}
                      disabled={isLoading}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1.5 rounded-md text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Run LLM Resume Extraction
                    </button>
                  </div>
                </div>
              </div>

              {/* ANALYSIS WORKSPACE RESULTS */}
              {resumeData && (
                <div className="grid grid-cols-12 gap-4">
                  
                  {/* SCORES AND PERSONAL DETAILS */}
                  <div className="col-span-12 md:col-span-4 space-y-4">
                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resume Core Score</span>
                      <div className="text-5xl font-black text-blue-400 mt-1">{resumeData.resumeScore}<span className="text-sm text-slate-500 font-normal">/100</span></div>
                      <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${resumeData.resumeScore}%` }}></div>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1.5 leading-snug">Calculated by scanning formatting, keywords, experience impact, and structural balance.</p>
                    </div>

                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ATS Match Index</span>
                      <div className="text-5xl font-black text-emerald-400 mt-1">{resumeData.atsScore}%</div>
                      <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${resumeData.atsScore}%` }}></div>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1.5 leading-snug">Denotes compatibility with automated resume screening pipelines and keyword indexing filters.</p>
                    </div>

                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-2.5">
                      <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-1.5">Parsed Details</h3>
                      <div>
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Contact Details</span>
                        <p className="text-xs text-slate-200 font-semibold font-mono">{resumeData.contact?.email || "No Email"}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{resumeData.contact?.phone || "No Phone"}</p>
                        <p className="text-[10px] text-slate-400 font-mono truncate">{resumeData.contact?.linkedin || "No LinkedIn"}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 block uppercase font-bold">Education</span>
                        {(resumeData.education || []).map((edu: any, i: number) => (
                          <p key={i} className="text-xs text-slate-300">
                            <strong>{edu.degree}</strong> ({edu.year})<br />
                            <span className="text-[10px] text-slate-400">{edu.institution}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* STRENGTHS AND WEAKNESSES CRITIQUE */}
                  <div className="col-span-12 md:col-span-8 space-y-4">
                    
                    {/* ACCORDIONS / DETAIL LISTINGS */}
                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-3.5">
                      <h3 className="text-xs font-bold uppercase text-white tracking-wider border-b border-slate-800 pb-1.5">Comprehensive Profile Audit</h3>
                      
                      {/* STRENGTHS */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px] uppercase tracking-wide">
                          <Check className="w-3.5 h-3.5" />
                          Key Strengths Detected
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-300 pl-3 text-xs leading-relaxed">
                          {(resumeData.strengths || []).map((s: string, i: number) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      {/* WEAKNESSES */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                        <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px] uppercase tracking-wide">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Identified Gaps & Weaknesses
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-300 pl-3 text-xs leading-relaxed">
                          {(resumeData.weaknesses || []).map((w: string, i: number) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      </div>

                      {/* IMPROVEMENTS */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                        <div className="flex items-center gap-1.5 text-blue-400 font-bold text-[11px] uppercase tracking-wide">
                          <Sparkles className="w-3.5 h-3.5" />
                          Recommended improvement roadmap
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-slate-300 pl-3 text-xs leading-relaxed">
                          {(resumeData.improvements || []).map((imp: string, i: number) => (
                            <li key={i} className="text-slate-200">
                              <span className="font-semibold text-blue-300">Action:</span> {imp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* EXTRACTED SKILLS CHIPS */}
                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                      <h3 className="text-xs font-bold uppercase text-white tracking-wider mb-2.5">Core Technical Skills Extracted ({ (resumeData.skills || []).length })</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {(resumeData.skills || []).map((skill: string, index: number) => (
                          <span
                            key={index}
                            className="text-[10px] bg-slate-800/90 hover:bg-slate-750 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/60 font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* ==========================================
              TAB 3: RESUME VS JOB DESCRIPTION MATCHER
              ========================================== */}
          {activeTab === 'matcher' && (
            !resumeData ? renderProfileWarning('Job Alignment Matcher & Recommender') : (
              <div className="grid grid-cols-12 gap-4 text-left">
              
              {/* CONFIGURATION COLUMN */}
              <div className="col-span-12 md:col-span-5 bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-wide">Job Match Configuration</h2>
                </div>
                
                {/* MATCH INPUTS */}
                <div className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 font-bold mb-1.5 uppercase text-[9px] tracking-wider">Candidate Skills Profile</label>
                    <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg max-h-[90px] overflow-y-auto flex flex-wrap gap-1">
                      {(resumeData?.skills || []).map((s: string, idx: number) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 text-[9px] px-1.5 py-0.5 rounded font-mono">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1.5 uppercase text-[9px] tracking-wider">Target Job Description (JD)</label>
                    <textarea
                      placeholder="Paste the target job description (skills, responsibilities, requirements) here to run a semantic alignment comparison..."
                      value={matcherJD}
                      onChange={(e) => setMatcherJD(e.target.value)}
                      className="w-full min-h-[140px] bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-blue-500 font-mono leading-relaxed"
                    />
                  </div>

                  <button
                    onClick={handleMatchJob}
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1.5 rounded-md text-xs transition-colors flex items-center justify-center gap-1 shadow"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Analyze Alignment Score
                  </button>
                </div>
              </div>

              {/* RESULTS COLUMN */}
              <div className="col-span-12 md:col-span-7 space-y-4">
                {matcherResult && (
                  <>
                    {/* HEADER SCORE */}
                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 flex items-center gap-5 justify-between">
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Alignment Index</span>
                        <h2 className="text-3xl font-black text-emerald-400 mt-1">{matcherResult.matchScore}% Match</h2>
                        <p className="text-[10px] text-slate-500 leading-tight mt-1">Reflects semantic coverage of required technical domains and experience thresholds.</p>
                      </div>
                      <div className="w-16 h-16 shrink-0 rounded-full border-4 border-slate-800 flex items-center justify-center font-bold text-white text-lg bg-emerald-500/10">
                        {matcherResult.matchScore >= 80 ? "HIGH" : "MID"}
                      </div>
                    </div>

                    {/* METRIC CHIPS COMPONENT */}
                    <div className="grid grid-cols-2 gap-4">
                      
                      <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">✓ Matched Keywords ({ (matcherResult.matchedSkills || []).length })</span>
                        <div className="flex flex-wrap gap-1">
                          {(matcherResult.matchedSkills || []).map((s: string, i: number) => (
                            <span key={i} className="text-[9px] bg-emerald-950/40 border border-emerald-900/60 text-emerald-300 font-semibold px-2 py-0.5 rounded-md">{s}</span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">✗ Missing/Gap Keywords ({ (matcherResult.missingSkills || []).length })</span>
                        <div className="flex flex-wrap gap-1">
                          {(matcherResult.missingSkills || []).map((s: string, i: number) => (
                            <span key={i} className="text-[9px] bg-red-950/40 border border-red-900/60 text-red-300 font-semibold px-2 py-0.5 rounded-md">{s}</span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* COMPARISON AND RECS */}
                    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-3.5">
                      <h3 className="text-xs font-bold uppercase text-white tracking-wider border-b border-slate-800 pb-1.5">Segmented Fit Analysis</h3>
                      
                      {/* ASPECTS LIST */}
                      <div className="space-y-2.5">
                        {(matcherResult.comparisonPoints || []).map((pt: any, i: number) => (
                          <div key={i} className="bg-slate-900/40 p-2.5 rounded border border-slate-800/80 text-xs">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-slate-200">{pt.aspect}</span>
                              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                pt.status === 'match' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                pt.status === 'partial' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                                'bg-red-500/10 text-red-400 border border-red-500/20'
                              }`}>{pt.status}</span>
                            </div>
                            <p className="text-slate-400 leading-relaxed text-[11px]">{pt.details}</p>
                          </div>
                        ))}
                      </div>

                      {/* BRIDGE THE GAPS RECS */}
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Bridge the Gap Recommendations</span>
                        <ul className="list-disc list-inside space-y-1 pl-1.5 text-xs text-slate-300 leading-relaxed">
                          {(matcherResult.recommendations || []).map((rec: string, i: number) => (
                            <li key={i}>{rec}</li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </>
                )}
              </div>

              {/* RECOMMENDED JOBS ENGINE BLOCK */}
              <div className="col-span-12 bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-4 mt-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wide">Job Recommendation Engine</h2>
                  </div>
                  <span className="text-[10px] text-slate-400">Generates custom openings matched to skills</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 text-xs items-end">
                  <div>
                    <label className="block text-slate-400 font-bold mb-1 uppercase text-[8px] tracking-wider">Desired Role</label>
                    <select
                      value={jobRecRole}
                      onChange={(e) => setJobRecRole(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 outline-none text-xs"
                    >
                      <option>Machine Learning Engineer</option>
                      <option>Software Developer</option>
                      <option>Data Scientist</option>
                      <option>Frontend Developer</option>
                      <option>Backend Engineer</option>
                      <option>Data Analyst</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold mb-1 uppercase text-[8px] tracking-wider">Location Pref</label>
                    <input
                      type="text"
                      placeholder="e.g. Remote, SF, Austin"
                      value={jobRecLoc}
                      onChange={(e) => setJobRecLoc(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold mb-1 uppercase text-[8px] tracking-wider">Experience Level</label>
                    <select
                      value={jobRecExp}
                      onChange={(e) => setJobRecExp(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-slate-200 outline-none text-xs"
                    >
                      <option>Entry</option>
                      <option>Mid</option>
                      <option>Senior</option>
                    </select>
                  </div>
                  <button
                    onClick={handleRecommendJobs}
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1.5 px-4 rounded text-xs transition-colors shadow flex items-center justify-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Query Recommendations
                  </button>
                </div>

                {/* JOB CARDS CONTAINER */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  {jobRecommendations.map((job: any, index: number) => (
                    <div key={index} className="bg-slate-900/50 border border-slate-800 rounded-lg p-3.5 hover:border-slate-750 flex flex-col justify-between text-left">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-8 h-8 bg-slate-800 rounded-md flex items-center justify-center font-extrabold text-white text-base">
                            {job.logoLetter || "J"}
                          </div>
                          <span className="text-xs font-black text-emerald-400">{job.matchPercentage}% Match</span>
                        </div>
                        <h4 className="text-xs font-bold text-white leading-tight">{job.role}</h4>
                        <p className="text-[10px] text-slate-400 mb-2">{job.company} • {job.location}</p>
                        <p className="text-[10px] text-slate-400 line-clamp-3 leading-relaxed mb-3.5">{job.description}</p>
                      </div>
                      <div className="border-t border-slate-850 pt-2.5">
                        <span className="text-[8px] text-slate-500 uppercase font-bold block mb-1">Required vs Current</span>
                        <div className="flex flex-wrap gap-1">
                          {job.requiredSkills.slice(0, 4).map((s: string, idx: number) => {
                            const isMatched = job.matchedSkills.includes(s);
                            return (
                              <span
                                key={idx}
                                className={`text-[8px] px-1.5 py-0.5 rounded font-medium ${
                                  isMatched ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-900/20' : 'bg-slate-800 text-slate-400 border border-slate-750'
                                }`}
                              >
                                {isMatched ? '✓ ' : '✗ '}{s}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              </div>
            )
          )}

          {/* ==========================================
              TAB 4: AI SKILL GAP ANALYZER ROADMAP
              ========================================== */}
           {activeTab === 'roadmap' && (
            !resumeData ? renderProfileWarning('AI Skill Gap Analyzer & Roadmap') : (
              <div className="space-y-4 text-left">
              
              {/* GOAL INPUT CONFIG */}
              <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Roadmap Goal</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={targetGoalRole}
                        onChange={(e) => setTargetGoalRole(e.target.value)}
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-blue-500 font-bold"
                      />
                    </div>
                    <p className="text-[10px] text-slate-500">Provide any target career goal (e.g. "Become a Data Scientist", "Senior Full-Stack Cloud Architect") to map matching metrics.</p>
                  </div>
                  <button
                    onClick={handleGenerateRoadmap}
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-1.5 px-4 rounded-md text-xs transition-colors shadow shrink-0 flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Regenerate Timeline
                  </button>
                </div>
              </div>

              {/* TIMELINE SECTION */}
              {roadmapData && (
                <div className="grid grid-cols-12 gap-4">
                  
                  {/* LEFT TIMELINE PROGRESS MAP */}
                  <div className="col-span-12 md:col-span-8 bg-[#1E293B] border border-slate-700 rounded-xl p-4">
                    <h2 className="text-xs font-bold uppercase text-white tracking-wider mb-4 border-b border-slate-850 pb-2 flex items-center justify-between">
                      <span>3-Month Learning Roadmap</span>
                      <span className="text-[10px] text-slate-400 font-normal">Target: {roadmapData.goalRole}</span>
                    </h2>
                    
                    {/* TIMELINE LIST */}
                    <div className="relative pl-6 flex flex-col gap-6 border-l border-slate-700 ml-3">
                      {(roadmapData.roadmap || []).map((step: any, idx: number) => (
                        <div key={idx} className="relative">
                          {/* Circle bullet */}
                          <div className={`absolute -left-[1.95rem] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#1E293B] flex items-center justify-center font-black text-[7px] text-white ${
                            idx === 0 ? 'bg-emerald-500' : idx === 1 ? 'bg-blue-500' : 'bg-slate-700'
                          }`}>
                            {idx + 1}
                          </div>

                          <div className="bg-slate-900/40 border border-slate-800/80 p-3 rounded-lg">
                            <h3 className="text-xs font-bold text-white leading-tight">{step.phase}</h3>
                            <p className="text-[11px] text-blue-300 font-semibold mt-0.5">{step.focus}</p>
                            <p className="text-[10.5px] text-slate-400 mt-2 leading-relaxed">{step.details}</p>
                            
                            {/* Milestone checks */}
                            <div className="mt-3.5 pt-2.5 border-t border-slate-850 space-y-2">
                              <span className="text-[8px] text-slate-500 uppercase font-black tracking-wider block">Month Milestones</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {(step.milestones || []).map((m: string, i: number) => (
                                  <div key={i} className="flex gap-1.5 items-start text-[10.5px] text-slate-300 leading-tight">
                                    <span className="text-blue-400 font-black shrink-0">■</span>
                                    <span>{m}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT STUDY RESOURCES PANEL */}
                  <div className="col-span-12 md:col-span-4 bg-[#1E293B] border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <h2 className="text-xs font-bold uppercase text-white tracking-wider mb-3.5 border-b border-slate-850 pb-2">Curated Free Study Resources</h2>
                      <div className="flex flex-col gap-2.5">
                        {(roadmapData.learningResources || []).map((res: any, idx: number) => (
                          <div key={idx} className="bg-slate-900/40 p-3 rounded-lg border border-slate-800/80 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-750">{res.type}</span>
                              <span className="text-[9px] text-slate-500 font-mono">Verified Resource</span>
                            </div>
                            <h4 className="text-xs font-bold text-white leading-tight">{res.name}</h4>
                            <p className="text-[10px] text-slate-400 leading-none">Topic: {res.topic}</p>
                            <a
                              href={res.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] text-blue-400 hover:underline flex items-center gap-0.5 font-bold mt-1.5 self-start"
                            >
                              Go to Syllabus <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg mt-4 text-xs">
                      <p className="text-blue-300 font-bold mb-1">Copilot Practice Strategy</p>
                      <p className="text-slate-400 text-[10px] leading-relaxed">
                        Follow the roadmap milestones meticulously. Create separate GitHub repositories for each month's projects, write rich README docs, and attach them to your active resume profile.
                      </p>
                    </div>
                  </div>

                </div>
              )}

              </div>
            )
          )}

          {/* ==========================================
              TAB 5: INTERACTIVE INTERVIEW PREPARATION
              ========================================== */}
          {activeTab === 'interview' && (
            !resumeData ? renderProfileWarning('Interactive Interview Portal') : (
              <div className="grid grid-cols-12 gap-4 text-left">
              
              {/* QUESTIONS LIST */}
              <div className="col-span-12 md:col-span-5 bg-[#1E293B] border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3 border-b border-slate-850 pb-2">
                    <h2 className="text-xs font-bold uppercase text-white tracking-wider flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-blue-400" />
                      Mock Interview Portal
                    </h2>
                    <button
                      onClick={handleFetchInterviewQuestions}
                      disabled={isLoading}
                      className="text-[9px] bg-slate-800 hover:bg-slate-750 text-slate-300 px-2 py-1 rounded border border-slate-700 flex items-center gap-1 transition-colors"
                    >
                      <RefreshCw className="w-2.5 h-2.5" />
                      Generate New
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 mb-3 leading-relaxed">Questions below have been dynamically tailored to drill deep into your active skills, projects, and work experience bullet points.</p>

                  <div className="flex flex-col gap-2">
                    {interviewQuestions.map((q: any) => (
                      <button
                        key={q.id}
                        onClick={() => {
                          setActiveQuestionId(q.id);
                          setUserInterviewAnswer("");
                          setGradingResult(null);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border text-xs flex flex-col gap-1 transition-all ${
                          activeQuestionId === q.id ? 'bg-blue-500/10 border-blue-500/70 shadow-sm' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[8px] font-bold uppercase px-1 rounded ${
                            q.type === 'Technical' ? 'bg-blue-500/20 text-blue-300' :
                            q.type === 'Coding' ? 'bg-indigo-500/20 text-indigo-300' :
                            'bg-amber-500/20 text-amber-300'
                          }`}>{q.type}</span>
                          <span className="text-[9px] text-slate-500 truncate max-w-[120px]">{q.context}</span>
                        </div>
                        <p className="text-slate-200 line-clamp-2 leading-relaxed text-[11px] font-medium">{q.question}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-850">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg text-[10px] text-slate-400 leading-relaxed">
                    <span className="font-bold text-slate-300 uppercase text-[9px] block mb-0.5">How to practice:</span>
                    Select a question, type your response objectively from memory, then submit for constructive grading by our FAANG-trained mock agent.
                  </div>
                </div>
              </div>

              {/* ANSWER CONSOLE */}
              <div className="col-span-12 md:col-span-7 space-y-4">
                {activeQuestionId && (
                  <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-3.5">
                    
                    {/* CURRENT QUESTION DISPLAY */}
                    {(() => {
                      const activeQ = interviewQuestions.find(q => q.id === activeQuestionId);
                      if (!activeQ) return null;
                      return (
                        <>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider">Active Challenge</span>
                              <span className="text-[10px] text-blue-300 font-mono">{activeQ.context}</span>
                            </div>
                            <h3 className="text-xs font-bold text-white bg-slate-900/40 p-3 rounded-lg border border-slate-800/80 leading-relaxed font-mono">{activeQ.question}</h3>
                          </div>

                          {/* USER TEXT INPUT */}
                          <div className="space-y-2">
                            <label className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider">Your Drafted Answer Response</label>
                            <textarea
                              placeholder="Type your detailed verbal response or conceptual code snippets here..."
                              value={userInterviewAnswer}
                              onChange={(e) => setUserInterviewAnswer(e.target.value)}
                              className="w-full min-h-[110px] bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs text-slate-200 outline-none focus:border-blue-500 font-mono leading-relaxed"
                            />
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-[10px] text-slate-500">Inputs evaluated relative to optimal context.</span>
                              <button
                                onClick={handleGradeAnswer}
                                disabled={isGrading || !userInterviewAnswer.trim()}
                                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-1 px-4 rounded text-[11px] transition-colors shadow flex items-center gap-1"
                              >
                                {isGrading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Award className="w-3 h-3" />}
                                Grade Verbal Response
                              </button>
                            </div>
                          </div>

                          {/* GRADING RESULTS WORKSPACE */}
                          {gradingResult && (
                            <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-lg space-y-3">
                              
                              <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Grading assessment report</span>
                                <div className="text-sm font-black text-white">Score: <span className="text-emerald-400 text-base">{gradingResult.score}</span><span className="text-slate-500 font-normal">/10</span></div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[11px]">
                                <div className="space-y-1">
                                  <span className="text-emerald-400 font-bold uppercase text-[9px] block">✓ Core Strengths Identified</span>
                                  <ul className="list-disc list-inside space-y-0.5 text-slate-300 pl-1 leading-snug">
                                    {(gradingResult.strengths || []).map((s: string, idx: number) => <li key={idx}>{s}</li>)}
                                  </ul>
                                </div>
                                <div className="space-y-1">
                                  <span className="text-amber-400 font-bold uppercase text-[9px] block">✗ Detected Technical Gaps</span>
                                  <ul className="list-disc list-inside space-y-0.5 text-slate-300 pl-1 leading-snug">
                                    {(gradingResult.gaps || []).map((g: string, idx: number) => <li key={idx}>{g}</li>)}
                                  </ul>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-slate-850">
                                <span className="text-blue-300 font-bold uppercase text-[9px] block mb-1">Recommended Refined Response Model</span>
                                <p className="text-[10.5px] text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-800/80 leading-relaxed font-mono whitespace-pre-line">{gradingResult.improvedAnswer}</p>
                              </div>

                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}
              </div>

              </div>
            )
          )}

          {/* ==========================================
              TAB 6: AI RESUME BUILDER WORKSPACE
              ========================================== */}
          {activeTab === 'builder' && (
            <div className="grid grid-cols-12 gap-4 text-left print:block">
              
              {/* BUILDER FORMS PANEL (Hidden in print mode) */}
              <div className="col-span-12 lg:col-span-6 bg-[#1E293B] border border-slate-700 rounded-xl p-4 space-y-4 print:hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Edit className="w-4 h-4 text-blue-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wide">Resume Draft Inputs</h2>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={handleLoadSampleBuilderData}
                      className="text-[10px] bg-slate-800 hover:bg-slate-750 text-blue-300 border border-slate-700 px-2.5 py-1 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer shadow-sm"
                      title="Fill builder with realistic sample resume data"
                    >
                      <Sparkles className="w-3 h-3 text-blue-400" /> Sample Preset
                    </button>
                    <button
                      type="button"
                      onClick={handleResetBuilderForm}
                      className="text-[10px] bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 px-2.5 py-1 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer shadow-sm"
                      title="Clear all draft input fields"
                    >
                      <RotateCcw className="w-3 h-3 text-slate-400" /> Clear All
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveBuilderResume}
                      className="text-[10px] bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1 rounded flex items-center gap-1 transition-colors shadow cursor-pointer"
                      title="Save builder draft and sync with Copilot"
                    >
                      <Check className="w-3 h-3" /> Save & Apply
                    </button>
                  </div>
                </div>

                {/* FORM INPUTS */}
                <div className="space-y-3.5 text-xs">
                  
                  {/* CONTACT GROUP */}
                  {(() => {
                    const contactComp = {
                      fields: [
                        { label: 'Full Name', filled: Boolean(builderForm.name?.trim()), weight: 30 },
                        { label: 'Email Address', filled: Boolean(builderForm.email?.trim() && builderForm.email.includes('@')), weight: 30 },
                        { label: 'Phone', filled: Boolean(builderForm.phone?.trim()), weight: 20 },
                        { label: 'LinkedIn', filled: Boolean(builderForm.linkedin?.trim()), weight: 20 },
                      ],
                      get percentage() { return this.fields.reduce((sum, f) => sum + (f.filled ? f.weight : 0), 0); },
                      get filledCount() { return this.fields.filter(f => f.filled).length; }
                    };

                    return (
                      <div className="bg-slate-900/40 p-3 border border-slate-800 rounded-xl space-y-2.5">
                        {/* SECTION HEADER & METRIC BADGE */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Contact & Identity Info</span>
                              <div className="group relative inline-flex items-center">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-400 hover:text-blue-300 transition-colors cursor-help shrink-0" />
                                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-2.5 bg-slate-950 border border-slate-700 rounded-lg shadow-2xl text-[10.5px] text-slate-200 z-30 leading-relaxed font-sans font-normal normal-case pointer-events-none">
                                  <div className="flex items-center gap-1 text-[9.5px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                                    <Sparkles className="w-3 h-3 text-blue-400 shrink-0" /> ATS Candidate Indexing
                                  </div>
                                  ATS algorithms parse contact details first. Complete name, verified email, phone, and LinkedIn allow recruiter databases to index your file and facilitate automated interview invitations.
                                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700" />
                                </div>
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                              contactComp.percentage === 100 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm' 
                                : contactComp.percentage >= 50 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}>
                              {contactComp.percentage}% Complete
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {contactComp.filledCount}/{contactComp.fields.length} Key Fields
                            </span>
                            <button
                              type="button"
                              onClick={() => setBuilderForm({ ...builderForm, name: '', email: '', phone: '', linkedin: '' })}
                              className="text-[9.5px] bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                              title="Clear all contact entries"
                            >
                              <RotateCcw className="w-2.5 h-2.5" /> Clear Section
                            </button>
                          </div>
                        </div>

                        {/* VISUAL PROGRESS BAR */}
                        <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden p-0.5 border border-slate-850">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              contactComp.percentage === 100 
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' 
                                : contactComp.percentage >= 50 
                                ? 'bg-amber-400' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${contactComp.percentage}%` }}
                          />
                        </div>

                        {/* FIELD COMPLETION CHECKLIST TAGS */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {contactComp.fields.map((f, i) => (
                            <span key={i} className={`text-[9.5px] px-2 py-0.5 rounded flex items-center gap-1 font-mono transition-colors ${
                              f.filled ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/50' : 'bg-slate-900/80 text-slate-500 border border-slate-800'
                            }`}>
                              {f.filled ? <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" /> : <span className="w-2 h-2 rounded-full border border-slate-600 inline-block shrink-0" />} {f.label}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          <div>
                            <label className="block text-slate-400 font-bold uppercase text-[8px] tracking-wider mb-1">Candidate Full Name</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.name}
                                onChange={(e) => setBuilderForm({ ...builderForm, name: e.target.value })}
                                placeholder="e.g. Alex Morgan"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.name && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, name: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold uppercase text-[8px] tracking-wider mb-1">Email Address</label>
                            <div className="relative">
                              <input
                                type="email"
                                value={builderForm.email}
                                onChange={(e) => setBuilderForm({ ...builderForm, email: e.target.value })}
                                placeholder="alex@example.com"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                              />
                              {builderForm.email && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, email: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold uppercase text-[8px] tracking-wider mb-1">Phone contact</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.phone}
                                onChange={(e) => setBuilderForm({ ...builderForm, phone: e.target.value })}
                                placeholder="+1 (555) 019-2834"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                              />
                              {builderForm.phone && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, phone: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold uppercase text-[8px] tracking-wider mb-1">LinkedIn Profile URL</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.linkedin}
                                onChange={(e) => setBuilderForm({ ...builderForm, linkedin: e.target.value })}
                                placeholder="linkedin.com/in/alexmorgan"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                              />
                              {builderForm.linkedin && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, linkedin: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* EDUCATION */}
                  {(() => {
                    const eduComp = {
                      fields: [
                        { label: 'Degree / Major', filled: Boolean(builderForm.educationDeg?.trim()), weight: 40 },
                        { label: 'Institution', filled: Boolean(builderForm.educationInst?.trim()), weight: 40 },
                        { label: 'Grad Year', filled: Boolean(builderForm.educationYear?.trim()), weight: 20 },
                      ],
                      get percentage() { return this.fields.reduce((sum, f) => sum + (f.filled ? f.weight : 0), 0); },
                      get filledCount() { return this.fields.filter(f => f.filled).length; }
                    };

                    return (
                      <div className="bg-slate-900/40 p-3 border border-slate-800 rounded-xl space-y-2.5">
                        {/* SECTION HEADER & METRIC BADGE */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Education Details</span>
                              <div className="group relative inline-flex items-center">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-400 hover:text-blue-300 transition-colors cursor-help shrink-0" />
                                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-2.5 bg-slate-950 border border-slate-700 rounded-lg shadow-2xl text-[10.5px] text-slate-200 z-30 leading-relaxed font-sans font-normal normal-case pointer-events-none">
                                  <div className="flex items-center gap-1 text-[9.5px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                                    <Sparkles className="w-3 h-3 text-blue-400 shrink-0" /> ATS Qualification Filter
                                  </div>
                                  ATS screeners check degree majors, accredited university names, and graduation years against baseline role criteria to pass automatic initial screens.
                                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700" />
                                </div>
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                              eduComp.percentage === 100 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm' 
                                : eduComp.percentage >= 50 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}>
                              {eduComp.percentage}% Complete
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {eduComp.filledCount}/{eduComp.fields.length} Key Fields
                            </span>
                            <button
                              type="button"
                              onClick={() => setBuilderForm({ ...builderForm, educationDeg: '', educationInst: '', educationYear: '' })}
                              className="text-[9.5px] bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                              title="Delete all education entries"
                            >
                              <RotateCcw className="w-2.5 h-2.5" /> Clear Section
                            </button>
                          </div>
                        </div>

                        {/* VISUAL PROGRESS BAR */}
                        <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden p-0.5 border border-slate-850">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              eduComp.percentage === 100 
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' 
                                : eduComp.percentage >= 50 
                                ? 'bg-amber-400' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${eduComp.percentage}%` }}
                          />
                        </div>

                        {/* FIELD COMPLETION CHECKLIST TAGS */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {eduComp.fields.map((f, i) => (
                            <span key={i} className={`text-[9.5px] px-2 py-0.5 rounded flex items-center gap-1 font-mono transition-colors ${
                              f.filled ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/50' : 'bg-slate-900/80 text-slate-500 border border-slate-800'
                            }`}>
                              {f.filled ? <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" /> : <span className="w-2 h-2 rounded-full border border-slate-600 inline-block shrink-0" />} {f.label}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                          <div className="col-span-2">
                            <label className="block text-slate-400 font-bold text-[8px] uppercase mb-1">Degree / Concentration</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.educationDeg}
                                onChange={(e) => setBuilderForm({ ...builderForm, educationDeg: e.target.value })}
                                placeholder="e.g. B.S. Computer Science"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.educationDeg && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, educationDeg: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold text-[8px] uppercase mb-1">Grad Year</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.educationYear}
                                onChange={(e) => setBuilderForm({ ...builderForm, educationYear: e.target.value })}
                                placeholder="e.g. 2024"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs font-mono transition-all"
                              />
                              {builderForm.educationYear && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, educationYear: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="col-span-3">
                            <label className="block text-slate-400 font-bold text-[8px] uppercase mb-1">Institution / University</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.educationInst}
                                onChange={(e) => setBuilderForm({ ...builderForm, educationInst: e.target.value })}
                                placeholder="e.g. Stanford University"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.educationInst && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, educationInst: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* SKILLS */}
                  {(() => {
                    const skillList = builderForm.skillsText ? builderForm.skillsText.split(',').filter(s => s.trim().length > 0) : [];
                    const skillsFilled = skillList.length >= 3;
                    const skillsCompPct = skillsFilled ? 100 : skillList.length > 0 ? 50 : 0;

                    return (
                      <div className="bg-slate-900/40 p-3 border border-slate-800 rounded-xl space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Technical Skills & Competencies</span>
                              <div className="group relative inline-flex items-center">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-400 hover:text-blue-300 transition-colors cursor-help shrink-0" />
                                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-2.5 bg-slate-950 border border-slate-700 rounded-lg shadow-2xl text-[10.5px] text-slate-200 z-30 leading-relaxed font-sans font-normal normal-case pointer-events-none">
                                  <div className="flex items-center gap-1 text-[9.5px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                                    <Sparkles className="w-3 h-3 text-blue-400 shrink-0" /> ATS Keyword Weighting
                                  </div>
                                  Skills carry heavy numerical weight in ATS search ranking algorithms. Listing key frameworks, programming languages, and tools boosts semantic relevancy scores.
                                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700" />
                                </div>
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                              skillsCompPct === 100 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm' 
                                : skillsCompPct >= 50 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}>
                              {skillsCompPct}% Complete
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {skillList.length} Skills Tagged
                            </span>
                            <button
                              type="button"
                              onClick={() => setBuilderForm({ ...builderForm, skillsText: '' })}
                              className="text-[9.5px] bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                              title="Clear all skill entries"
                            >
                              <RotateCcw className="w-2.5 h-2.5" /> Clear Section
                            </button>
                          </div>
                        </div>

                        <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden p-0.5 border border-slate-850">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              skillsCompPct === 100 
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' 
                                : skillsCompPct >= 50 
                                ? 'bg-amber-400' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${skillsCompPct}%` }}
                          />
                        </div>

                        <div className="pt-1">
                          <label className="block text-slate-400 font-bold mb-1 uppercase text-[8px] tracking-wider">Skills List (Comma separated)</label>
                          <div className="relative">
                            <textarea
                              value={builderForm.skillsText}
                              onChange={(e) => setBuilderForm({ ...builderForm, skillsText: e.target.value })}
                              placeholder="React, PyTorch, Node.js, SQL, AWS, Docker..."
                              className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded p-2 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                              rows={2}
                            />
                            {builderForm.skillsText && (
                              <button
                                type="button"
                                onClick={() => setBuilderForm({ ...builderForm, skillsText: '' })}
                                className="absolute right-2 top-2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                title="Clear skills"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* PROJECTS */}
                  {(() => {
                    const projectComp = {
                      fields: [
                        { label: 'Project Title', filled: Boolean(builderForm.projectTitle?.trim()), weight: 30 },
                        { label: 'Tech Stack', filled: Boolean(builderForm.projectTech?.trim()), weight: 30 },
                        { label: 'Description', filled: Boolean(builderForm.projectDesc?.trim() && builderForm.projectDesc.trim().length >= 10), weight: 40 },
                      ],
                      get percentage() { return this.fields.reduce((sum, f) => sum + (f.filled ? f.weight : 0), 0); },
                      get filledCount() { return this.fields.filter(f => f.filled).length; }
                    };

                    return (
                      <div className="bg-slate-900/40 p-3 border border-slate-800 rounded-xl space-y-2.5">
                        {/* SECTION HEADER & METRIC BADGE */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Featured Projects Draft</span>
                              <div className="group relative inline-flex items-center">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-400 hover:text-blue-300 transition-colors cursor-help shrink-0" />
                                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-2.5 bg-slate-950 border border-slate-700 rounded-lg shadow-2xl text-[10.5px] text-slate-200 z-30 leading-relaxed font-sans font-normal normal-case pointer-events-none">
                                  <div className="flex items-center gap-1 text-[9.5px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                                    <Sparkles className="w-3 h-3 text-blue-400 shrink-0" /> ATS Context Indexing
                                  </div>
                                  Projects demonstrate hands-on application. ATS engines extract project titles, tech tags, and bulleted achievements to verify technical experience.
                                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700" />
                                </div>
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                              projectComp.percentage === 100 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm' 
                                : projectComp.percentage >= 50 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}>
                              {projectComp.percentage}% Complete
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {projectComp.filledCount}/{projectComp.fields.length} Key Fields
                            </span>
                            <button
                              type="button"
                              onClick={() => setBuilderForm({ ...builderForm, projectTitle: '', projectTech: '', projectDesc: '' })}
                              className="text-[9.5px] bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                              title="Delete project entry"
                            >
                              <RotateCcw className="w-2.5 h-2.5" /> Clear Section
                            </button>
                          </div>
                        </div>

                        {/* VISUAL PROGRESS BAR */}
                        <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden p-0.5 border border-slate-850">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              projectComp.percentage === 100 
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' 
                                : projectComp.percentage >= 50 
                                ? 'bg-amber-400' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${projectComp.percentage}%` }}
                          />
                        </div>

                        {/* FIELD COMPLETION CHECKLIST TAGS */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {projectComp.fields.map((f, i) => (
                            <span key={i} className={`text-[9.5px] px-2 py-0.5 rounded flex items-center gap-1 font-mono transition-colors ${
                              f.filled ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/50' : 'bg-slate-900/80 text-slate-500 border border-slate-800'
                            }`}>
                              {f.filled ? <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" /> : <span className="w-2 h-2 rounded-full border border-slate-600 inline-block shrink-0" />} {f.label}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div>
                            <label className="block text-slate-400 font-bold mb-1 text-[8px] uppercase">Project Name</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.projectTitle}
                                onChange={(e) => setBuilderForm({ ...builderForm, projectTitle: e.target.value })}
                                placeholder="e.g. Distributed Fraud Detection Engine"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.projectTitle && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, projectTitle: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold mb-1 text-[8px] uppercase">Tech Stack tags (Comma separated)</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.projectTech}
                                onChange={(e) => setBuilderForm({ ...builderForm, projectTech: e.target.value })}
                                placeholder="e.g. Python, PyTorch, Kafka, React"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                              />
                              {builderForm.projectTech && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, projectTech: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-slate-400 font-bold text-[8px] uppercase">Project Bullets / Description</label>
                              <button
                                onClick={() => handleEnhanceBullets('project')}
                                disabled={isLoading}
                                className="text-[8px] text-blue-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                              >
                                <Sparkles className="w-2.5 h-2.5" /> Enhance Project Bullets with AI
                              </button>
                            </div>
                            <div className="relative">
                              <textarea
                                value={builderForm.projectDesc}
                                onChange={(e) => setBuilderForm({ ...builderForm, projectDesc: e.target.value })}
                                placeholder="• Architected microservice streaming pipeline processing 50k events/sec..."
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded p-2 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                                rows={3}
                              />
                              {builderForm.projectDesc && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, projectDesc: '' })}
                                  className="absolute right-2 top-2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear text"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* EXPERIENCE */}
                  {(() => {
                    const expComp = {
                      fields: [
                        { label: 'Role Title', filled: Boolean(builderForm.expRole?.trim()), weight: 25 },
                        { label: 'Company', filled: Boolean(builderForm.expCompany?.trim()), weight: 25 },
                        { label: 'Duration', filled: Boolean(builderForm.expDuration?.trim()), weight: 20 },
                        { label: 'Achievements', filled: Boolean(builderForm.expDesc?.trim() && builderForm.expDesc.trim().length >= 10), weight: 30 },
                      ],
                      get percentage() { return this.fields.reduce((sum, f) => sum + (f.filled ? f.weight : 0), 0); },
                      get filledCount() { return this.fields.filter(f => f.filled).length; }
                    };

                    return (
                      <div className="bg-slate-900/40 p-3 border border-slate-800 rounded-xl space-y-2.5">
                        {/* SECTION HEADER & METRIC BADGE */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Work Experience / Internships</span>
                              <div className="group relative inline-flex items-center">
                                <HelpCircle className="w-3.5 h-3.5 text-blue-400 hover:text-blue-300 transition-colors cursor-help shrink-0" />
                                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-64 p-2.5 bg-slate-950 border border-slate-700 rounded-lg shadow-2xl text-[10.5px] text-slate-200 z-30 leading-relaxed font-sans font-normal normal-case pointer-events-none">
                                  <div className="flex items-center gap-1 text-[9.5px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                                    <Sparkles className="w-3 h-3 text-blue-400 shrink-0" /> ATS Core Ranking Factor
                                  </div>
                                  Work experience is the primary weighting engine in ATS candidate ranking algorithms. Standard job titles, company names, clear timelines, and quantified achievement bullet points score highest.
                                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-700" />
                                </div>
                              </div>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all ${
                              expComp.percentage === 100 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm' 
                                : expComp.percentage >= 50 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}>
                              {expComp.percentage}% Complete
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {expComp.filledCount}/{expComp.fields.length} Key Fields
                            </span>
                            <button
                              type="button"
                              onClick={() => setBuilderForm({ ...builderForm, expRole: '', expCompany: '', expDuration: '', expDesc: '' })}
                              className="text-[9.5px] bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                              title="Delete experience entry"
                            >
                              <RotateCcw className="w-2.5 h-2.5" /> Clear Section
                            </button>
                          </div>
                        </div>

                        {/* VISUAL PROGRESS BAR */}
                        <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden p-0.5 border border-slate-850">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              expComp.percentage === 100 
                                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' 
                                : expComp.percentage >= 50 
                                ? 'bg-amber-400' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${expComp.percentage}%` }}
                          />
                        </div>

                        {/* FIELD COMPLETION CHECKLIST TAGS */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          {expComp.fields.map((f, i) => (
                            <span key={i} className={`text-[9.5px] px-2 py-0.5 rounded flex items-center gap-1 font-mono transition-colors ${
                              f.filled ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/50' : 'bg-slate-900/80 text-slate-500 border border-slate-800'
                            }`}>
                              {f.filled ? <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" /> : <span className="w-2 h-2 rounded-full border border-slate-600 inline-block shrink-0" />} {f.label}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                          <div>
                            <label className="block text-slate-400 font-bold mb-1 text-[8px] uppercase">Role / Job Title</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.expRole}
                                onChange={(e) => setBuilderForm({ ...builderForm, expRole: e.target.value })}
                                placeholder="e.g. Senior Software Engineer"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.expRole && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, expRole: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold mb-1 text-[8px] uppercase">Company name</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.expCompany}
                                onChange={(e) => setBuilderForm({ ...builderForm, expCompany: e.target.value })}
                                placeholder="e.g. Acme Corp"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs transition-all"
                              />
                              {builderForm.expCompany && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, expCompany: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div>
                            <label className="block text-slate-400 font-bold mb-1 text-[8px] uppercase">Duration</label>
                            <div className="relative">
                              <input
                                type="text"
                                value={builderForm.expDuration}
                                onChange={(e) => setBuilderForm({ ...builderForm, expDuration: e.target.value })}
                                placeholder="e.g. 2022 - Present"
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded px-2.5 py-1.5 pr-7 text-slate-200 outline-none text-xs font-mono transition-all"
                              />
                              {builderForm.expDuration && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, expDuration: '' })}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear field"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="col-span-3">
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-slate-400 font-bold text-[8px] uppercase">Achievements Description</label>
                              <button
                                onClick={() => handleEnhanceBullets('experience')}
                                disabled={isLoading}
                                className="text-[8px] text-blue-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                              >
                                <Sparkles className="w-2.5 h-2.5" /> Enhance Experience Bullets with AI
                              </button>
                            </div>
                            <div className="relative">
                              <textarea
                                value={builderForm.expDesc}
                                onChange={(e) => setBuilderForm({ ...builderForm, expDesc: e.target.value })}
                                placeholder="• Spearheaded React microfrontend architecture reducing load times by 42%..."
                                className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/40 rounded p-2 pr-7 text-slate-200 outline-none font-mono text-xs transition-all"
                                rows={3}
                              />
                              {builderForm.expDesc && (
                                <button
                                  type="button"
                                  onClick={() => setBuilderForm({ ...builderForm, expDesc: '' })}
                                  className="absolute right-2 top-2 text-slate-500 hover:text-rose-400 p-0.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
                                  title="Clear text"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                </div>
              </div>

              {/* REAL-TIME PREVIEW SHEET */}
              <div className="col-span-12 lg:col-span-6 space-y-4 print:w-full print:p-0">
                
                {/* TOOLBAR (Hidden in print mode) */}
                <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">Style Template:</span>
                    <select
                      value={builderTemplate}
                      onChange={(e: any) => setBuilderTemplate(e.target.value)}
                      className="bg-slate-900 border border-slate-700 rounded text-xs px-2.5 py-1 outline-none text-slate-200"
                    >
                      <option value="slate">Elegant Slate</option>
                      <option value="teal">Modern Teal</option>
                      <option value="high-density">High Density Compact</option>
                    </select>
                  </div>

                  {/* DOWNLOAD & EXPORT ACTION BUTTONS */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={handlePrintResume}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10.5px] px-2.5 py-1.5 rounded transition-all shadow flex items-center gap-1 cursor-pointer"
                      title="Open print dialog to save as PDF or print document"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print / PDF
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadResumeTXT}
                      className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold text-[10.5px] px-2.5 py-1.5 rounded transition-all shadow flex items-center gap-1 cursor-pointer"
                      title="Download formatted plain text resume file (.txt)"
                    >
                      <Download className="w-3.5 h-3.5 text-blue-400" />
                      TXT
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadResumeHTML}
                      className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold text-[10.5px] px-2.5 py-1.5 rounded transition-all shadow flex items-center gap-1 cursor-pointer"
                      title="Download standalone styled web resume (.html)"
                    >
                      <FileText className="w-3.5 h-3.5 text-amber-400" />
                      HTML
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadResumeJSON}
                      className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold text-[10.5px] px-2.5 py-1.5 rounded transition-all shadow flex items-center gap-1 cursor-pointer"
                      title="Export structured resume data file (.json)"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      JSON
                    </button>
                  </div>
                </div>

                {/* TEMPLATE CONTAINER */}
                <div
                  ref={resumePrintRef}
                  className={`border shadow-xl rounded-xl p-6 text-left transition-all ${
                    builderTemplate === 'slate' ? 'bg-[#1E293B] border-slate-700 text-slate-200' :
                    builderTemplate === 'teal' ? 'bg-slate-950 border-teal-900/80 text-slate-100' :
                    'bg-[#0F172A] border-slate-800 text-slate-300 p-4 leading-tight text-xs'
                  } print:bg-white print:text-black print:border-none print:shadow-none print:w-full print:p-0`}
                >
                  {/* HEADER */}
                  <div className="border-b border-slate-700/60 pb-3 mb-4 text-center print:border-slate-300">
                    <h2 className="text-xl font-bold tracking-tight uppercase print:text-black">{builderForm.name || "YOUR NAME"}</h2>
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono mt-1.5 print:text-slate-600">
                      <span>{builderForm.email || "email@example.com"}</span>
                      <span>•</span>
                      <span>{builderForm.phone || "+1 (555) 019-2834"}</span>
                      <span>•</span>
                      <span>{builderForm.linkedin || "linkedin.com/in/profile"}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    
                    {/* EDUCATION */}
                    <div>
                      <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 border-b ${
                        builderTemplate === 'teal' ? 'text-teal-400 border-teal-900/60' : 'text-blue-400 border-slate-800'
                      } pb-1 print:text-black print:border-slate-300`}>Education Details</h3>
                      <div className="flex justify-between items-start text-xs">
                        <div>
                          <p className="font-bold">{builderForm.educationDeg || "Your Degree"}</p>
                          <p className="text-slate-400 print:text-slate-600">{builderForm.educationInst || "University / College"}</p>
                        </div>
                        <span className="font-mono text-slate-400 print:text-slate-600">{builderForm.educationYear || "Year"}</span>
                      </div>
                    </div>

                    {/* SKILLS */}
                    <div>
                      <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 border-b ${
                        builderTemplate === 'teal' ? 'text-teal-400 border-teal-900/60' : 'text-blue-400 border-slate-800'
                      } pb-1 print:text-black print:border-slate-300`}>Core Technical Competencies</h3>
                      <p className="text-xs text-slate-300 font-mono print:text-black leading-relaxed">
                        {builderForm.skillsText || "List, of, your, core, competencies"}
                      </p>
                    </div>

                    {/* PROJECTS */}
                    <div>
                      <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 border-b ${
                        builderTemplate === 'teal' ? 'text-teal-400 border-teal-900/60' : 'text-blue-400 border-slate-800'
                      } pb-1 print:text-black print:border-slate-300`}>Technical Portfolio Projects</h3>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between items-baseline mb-1">
                            <span className="font-bold text-xs">{builderForm.projectTitle || "Project Title"}</span>
                            <span className="text-[10px] text-slate-400 font-mono print:text-slate-600">[{builderForm.projectTech || "Python, React"}]</span>
                          </div>
                          <p className="text-xs text-slate-400 whitespace-pre-line leading-relaxed print:text-black">
                            {builderForm.projectDesc || "Detailed metric-focused descriptions."}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* EXPERIENCE */}
                    <div>
                      <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 border-b ${
                        builderTemplate === 'teal' ? 'text-teal-400 border-teal-900/60' : 'text-blue-400 border-slate-800'
                      } pb-1 print:text-black print:border-slate-300`}>Professional Work History</h3>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between items-baseline mb-1">
                            <div>
                              <span className="font-bold text-xs">{builderForm.expRole || "Role Title"}</span>
                              <span className="text-xs text-slate-400 print:text-slate-600"> @ {builderForm.expCompany || "Company"}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono print:text-slate-600">{builderForm.expDuration || "Duration"}</span>
                          </div>
                          <p className="text-xs text-slate-400 whitespace-pre-line leading-relaxed print:text-black">
                            {builderForm.expDesc || "Accomplishments description."}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                <p className="text-[10px] text-slate-500 italic print:hidden text-center">
                  *Tip: Set browser print settings to "Landscape/Portrait" and toggle background graphics for perfect prints.
                </p>
              </div>

            </div>
          )}

          {/* ==========================================
              TAB 7: FULL STRATEGIC COACHING CHATBOT
              ========================================== */}
          {activeTab === 'chat' && (
            <div className="bg-[#1E293B] border border-slate-700 rounded-xl flex flex-col h-[540px] text-left overflow-hidden">
              
              {/* CHAT HEADER */}
              <div className="bg-slate-800/80 border-b border-slate-750 px-4 py-3 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <h2 className="text-xs font-black uppercase text-white tracking-wider">CareerAI Strategic Coaching</h2>
                    <p className="text-[9px] text-slate-500">Active context: {resumeData?.name || "Draft Resume"} profile</p>
                  </div>
                </div>
                <button
                  onClick={() => setChatMessages([{ sender: 'copilot', text: "Workspace refreshed. Ask me anything about technology roles, skill gaps, resume bullet enhancements, or technical mock strategies!" }])}
                  className="text-[9px] text-slate-400 hover:text-slate-200 border border-slate-700 rounded px-2 py-0.5"
                >
                  Reset Chat
                </button>
              </div>

              {/* MESSAGES THREAD */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-900/30">
                {chatMessages.map((msg: any, idx: number) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 text-white font-medium'
                          : 'bg-slate-800 text-slate-200 border border-slate-700 font-mono whitespace-pre-line'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* CHAT INPUT AREA */}
              <div className="p-3 bg-slate-800 border-t border-slate-750 flex items-center gap-2.5 shrink-0">
                <input
                  type="text"
                  placeholder="Ask for roadmap feedback, certification tips, tech stack optimization suggestions..."
                  value={chatbotInput}
                  onChange={(e) => setChatbotInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-xs text-slate-200 outline-none focus:border-blue-500 font-mono"
                />
                <button
                  onClick={handleSendChatMessage}
                  disabled={isLoading || !chatbotInput.trim()}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-bold p-2 rounded-lg transition-colors shadow flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* FOOTER FOOT (Hidden in print mode) */}
      <footer className="bg-[#0F172A] border-t border-slate-800 px-6 py-2.5 flex justify-between items-center text-[10px] text-slate-500 print:hidden shrink-0" id="app-footer">
        <span>v3.0.0 carrier release stable</span>
        <div className="flex gap-4">
          <span>LLM Engine: Gemini 3.5 Flash</span>
          <span>Security Protocol: SSL Server Proxied</span>
          <span>Status: Active</span>
        </div>
      </footer>

      {/* AUTHENTICATION LOGIN / REGISTER MODAL */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#1E293B] border border-slate-700/80 shadow-2xl rounded-2xl max-w-md w-full overflow-hidden flex flex-col text-left">
            
            {/* MODAL HEADER */}
            <div className="p-5 bg-gradient-to-r from-slate-900 to-[#1E293B] border-b border-slate-700/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/30">
                  C
                </div>
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    CareerAI Portal
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded font-mono font-bold">AUTH</span>
                  </h2>
                  <p className="text-[11px] text-slate-400">Sign in to save candidate resumes & track AI roadmaps</p>
                </div>
              </div>
              <button
                onClick={() => setIsAuthModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* TAB SELECTOR */}
            <div className="flex border-b border-slate-700/80 bg-slate-900/60 p-1 text-xs font-bold">
              <button
                onClick={() => { setAuthMode('login'); setAuthNotice(null); }}
                className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${authMode === 'login' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <LogIn className="w-3.5 h-3.5 inline mr-1.5" /> Sign In
              </button>
              <button
                onClick={() => { setAuthMode('register'); setAuthNotice(null); }}
                className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${authMode === 'register' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <UserPlus className="w-3.5 h-3.5 inline mr-1.5" /> Register
              </button>
              <button
                onClick={() => { setAuthMode('forgot'); setAuthNotice(null); }}
                className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${authMode === 'forgot' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Key className="w-3.5 h-3.5 inline mr-1.5" /> Recover
              </button>
            </div>

            {/* MODAL NOTICE BANNER */}
            {authNotice && (
              <div className={`px-5 py-2.5 text-xs border-b flex items-center gap-2 ${authNotice.type === 'error' ? 'bg-red-950/40 border-red-800 text-red-300' : 'bg-emerald-950/40 border-emerald-800 text-emerald-300'}`}>
                {authNotice.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />}
                <span>{authNotice.text}</span>
              </div>
            )}

            {/* MODAL BODY FORMS */}
            <div className="p-5 space-y-4 overflow-y-auto max-h-[75vh]">
              
              {/* MODE 1: LOGIN */}
              {authMode === 'login' && (
                <form onSubmit={(e) => { e.preventDefault(); handleAuthLogin(); }} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Password</label>
                      <button
                        type="button"
                        onClick={() => setAuthMode('forgot')}
                        className="text-[11px] text-blue-400 hover:underline"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl pl-9 pr-10 py-2.5 text-xs text-white outline-none font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-0"
                      />
                      <span>Keep me signed in</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" /> Sign In to CareerAI
                  </button>

                  {/* QUICK DEMO LOGIN PRESETS */}
                  <div className="pt-3 border-t border-slate-700/80 space-y-2">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Quick Demo Preset Accounts</p>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAuthLogin('rajesh@example.com', 'password123')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 rounded-lg text-center text-[10.5px] font-semibold text-slate-300 transition-all cursor-pointer"
                      >
                        <span className="block text-emerald-400 font-bold">Rajesh</span>
                        <span className="text-[9px] text-slate-500 block truncate">ML Engineer</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAuthLogin('priya@example.com', 'password123')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/50 rounded-lg text-center text-[10.5px] font-semibold text-slate-300 transition-all cursor-pointer"
                      >
                        <span className="block text-indigo-400 font-bold">Priya</span>
                        <span className="text-[9px] text-slate-500 block truncate">Full-Stack</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAuthLogin('david@example.com', 'password123')}
                        className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/50 rounded-lg text-center text-[10.5px] font-semibold text-slate-300 transition-all cursor-pointer"
                      >
                        <span className="block text-amber-400 font-bold">David</span>
                        <span className="text-[9px] text-slate-500 block truncate">BI Director</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* MODE 2: REGISTER */}
              {authMode === 'register' && (
                <form onSubmit={(e) => { e.preventDefault(); handleAuthRegister(); }} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={authFullName}
                        onChange={(e) => setAuthFullName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2 text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2 text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Primary Career Role Goal</label>
                    <select
                      value={authRoleInterest}
                      onChange={(e) => setAuthRoleInterest(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                    >
                      <option value="Software Engineer">Software Engineer (Full-Stack / Frontend / Backend)</option>
                      <option value="Machine Learning Engineer">Machine Learning / AI Engineer</option>
                      <option value="Data Scientist">Data Scientist & Analytics Specialist</option>
                      <option value="Product Manager">Technical Product Manager</option>
                      <option value="DevOps / Cloud Architect">DevOps / Cloud Solutions Architect</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Password</label>
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-white outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Confirm Password</label>
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={authConfirmPassword}
                        onChange={(e) => setAuthConfirmPassword(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <UserPlus className="w-4 h-4" /> Create Free CareerAI Account
                  </button>
                </form>
              )}

              {/* MODE 3: FORGOT PASSWORD */}
              {authMode === 'forgot' && (
                <form onSubmit={(e) => { e.preventDefault(); handleAuthReset(); }} className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Enter the email address associated with your account and we will send a password reset verification link.
                  </p>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">Registered Email</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white outline-none font-mono"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                  >
                    Send Recovery Verification Link
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-center text-xs text-slate-400 hover:text-white pt-2 block cursor-pointer"
                  >
                    ← Back to Sign In
                  </button>
                </form>
              )}

            </div>

            {/* MODAL FOOTER */}
            <div className="p-3 bg-slate-900/80 border-t border-slate-800 text-center text-[10.5px] text-slate-500 flex items-center justify-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Secure Credentials Protection • Offline Client Storage
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
