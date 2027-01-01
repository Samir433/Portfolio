import { Code, Database, Brain, Cloud, Terminal, Monitor, MessageSquare, Video, FileText, Car } from "lucide-react";

export const DATA = {
  name: "Samir Atpadkar",
  role: "AI/ML Engineer | Generative AI & Agentic AI",
  tagline: "Building production-grade Python backends, LLM applications, RAG pipelines, agentic workflows, and ML forecasting systems.",
  summary: "AI/ML Engineer with 1.5+ years of full-time experience, plus internships and part-time AI/ML work, building production-grade Python backends, LLM applications, RAG pipelines, agentic workflows, and ML forecasting systems. Skilled in Python, FastAPI, LangChain, LangGraph, MCP, SQL, Azure, and GCP, with a focus on scalable backend development.",
  email: "samatpadkar183@gmail.com",
  education: {
    institution: "Bharati Vidyapeeth's College of Engineering, Pune, India",
    degree: "B.E. Computer Engineering",
    period: "Dec 2021 – Jun 2025",
    result: "8.7/10",
  },
  highlights: [
    { value: "1.5+", label: "years full-time" },
    { value: "20–25%", label: "less overstock" },
    { value: "300+", label: "DSA problems" },
  ],
  social: {
    github: "https://github.com/Samir433",
    linkedin: "https://www.linkedin.com/in/samir-atpadkar-199233235/",
    kaggle: "https://www.kaggle.com/samiratpadkar",
    leetcode: "https://leetcode.com/u/Samir04/",
    codechef: "https://www.codechef.com/users/samir433",
  },
  skills: [
    {
      category: "Generative & Agentic AI",
      items: ["LLMs", "RAG", "Prompt Engineering", "LangChain", "LangGraph", "MCP", "LangSmith", "Tool Calling", "Vector Search"],
      icon: Brain,
    },
    {
      category: "Languages & Backend",
      items: ["Python", "SQL", "FastAPI", "REST APIs", "Flask"],
      icon: Terminal,
    },
    {
      category: "Cloud & DevOps",
      items: ["Azure", "GCP", "Docker", "CI/CD", "GitHub Actions"],
      icon: Cloud,
    },
    {
      category: "Machine Learning & Data",
      items: ["Machine Learning", "Deep Learning", "NLP", "Time-Series Forecasting", "TensorFlow", "Scikit-learn", "Hugging Face"],
      icon: Code,
    },
    {
      category: "Databases & Vector Search",
      items: ["PostgreSQL", "MySQL", "SQLite", "Astra DB", "FAISS", "Pinecone", "Chroma DB"],
      icon: Database,
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "Claude Code", "Cursor", "GitHub Copilot", "VS Code"],
      icon: Monitor,
    },
  ],
  experience: [
    {
      company: "Rudder Analytics",
      role: "AI/ML Engineer",
      period: "Oct 2025 – Present",
      description: "Led FastAPI backend development and solution architecture for an AI demand planning platform serving two e-commerce clients. Built SKU-level SARIMAX forecasting and AI-driven buy recommendations, safety stock, and overstock alerts, reducing overstock inventory by about 20–25%. Containerized and deployed across production and development through GitHub Actions CI/CD. Also built a schema-aware, multi-agent natural-language-to-SQL application with critique, validation, and correction workflows.",
    },
    {
      company: "Rudder Analytics",
      role: "Analyst Trainee",
      period: "Jan 2025 – Sep 2025",
      description: "Built hands-on AI/ML projects across Python, NLP, RAG, vector databases, LangChain, LangGraph, and LLMs on Azure and GCP.",
    },
    {
      company: "India Meteorological Department (Government of India)",
      role: "Machine Learning Research Intern",
      period: "Aug 2024 – Dec 2024",
      description: "Collected and preprocessed 20 years of data from three radiation stations, analyzed meteorological correlations, and validated six machine-learning models—including Linear Regression, LSTM, and Prophet—for station-specific forecasts.",
    },
    {
      company: "TechEnhance",
      role: "AI/ML Intern",
      period: "Oct 2024 – Dec 2024",
      description: "Developed and deployed a LangChain RAG chatbot on Azure Web App with CI/CD to process PDF, PPT, and DOCX files; added a custom JSON interaction feature.",
    },
  ],
  projects: [
    {
      title: "Hiring Assistant Chatbot",
      description: "Generative AI interview-preparation chatbot built with Llama 3 that creates role-specific questions from candidate experience. Deployed on Azure through GitHub Actions CI/CD, with 95% reported relevance for generated questions.",
      tech: ["Llama 3", "Groq", "Embeddings", "Python", "Streamlit", "Azure"],
      github: "https://github.com/Samir433/Hiring_Assistant_Bot",
      icon: MessageSquare,
      impact: "Achieved 95% question relevance in the reported evaluation."
    },
    {
      title: "WhatsApp Chat Analysis",
      description: "Analytical tool for visualizing WhatsApp chat data. Provides insights on individual and group message frequency, activity patterns, and engagement.",
      tech: ["Python", "Pandas", "Data Visualization"],
      github: "https://github.com/Samir433/whatsapp-chat-analysis",
      icon: MessageSquare,
      impact: "Empowered users to derive actionable insights from personal data."
    },
    {
      title: "YouTube RAG Chatbot",
      description: "RAG application that answers questions about YouTube videos using MiniLM embeddings, FAISS retrieval, and Gemma, with LangSmith tracing to investigate retrieval quality.",
      tech: ["Python", "LangChain", "FAISS", "MiniLM", "Gemma", "LangSmith"],
      github: "https://github.com/Samir433/YouTubeRAGChatbot",
      icon: Video,
      impact: "Makes information in video content searchable through grounded question answering."
    },
    {
      title: "PDF Chatbot",
      description: "Conversational AI for querying PDF documents using OpenAI API. Supports real-time Q&A over uploaded documents.",
      tech: ["OpenAI API", "React", "Python"],
      github: "https://github.com/Samir433/PDF_QA_USING_OPENAI_API",
      icon: FileText,
      impact: "Improved document analysis efficiency."
    },
    {
      title: "Car Price Prediction",
      description: "Machine Learning regression system to predict car prices based on features. Includes comprehensive feature engineering and model evaluation.",
      tech: ["Machine Learning", "Regression", "Scikit-learn"],
      github: "https://github.com/Samir433/Car_Price_Prediction",
      icon: Car,
      impact: "Accurate price estimation model for market analysis."
    },
  ],
  achievements: [
    "LeetCode: 1,735+ max rating, 300+ DSA problems solved, top 10% globally",
    "Published an IEEE research paper on NLP and Transformer architectures",
    "Microsoft Azure Fundamentals (AZ-900) and Azure AI Fundamentals (AI-900)",
    "Generative AI training through AWS and Udemy",
  ]
};
