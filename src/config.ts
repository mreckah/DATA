import { asset } from "./utils/asset";

export const config = {
    developer: {
        name: "Oussama",
        fullName: "Oussama NABBAR",
        title: "Data & Analytics Consultant",
        description: "Data & Analytics Consultant with an engineering degree in Big Data & Cloud Computing, serving finance and insurance clients. Experienced in data quality, data pipelines, BI reporting and LLM applications with Microsoft Fabric, Oracle APEX and Power BI."
    },
    social: {
        github: "mreckah",
        email: "m.reckahwalt@gmail.com",
        location: "Casablanca, Morocco"
    },
    about: {
        title: "About Me",
        description: "Data & Analytics Consultant with an engineering degree in Big Data & Cloud Computing, serving finance and insurance clients. Experienced in data quality, data pipelines, BI reporting and LLM applications with Microsoft Fabric, Oracle APEX and Power BI.",
        school: "ENSET Mohammedia",
        specialization: "Big Data and Cloud Computing",
        educationDates: "2023 - 2026",
        languages: ["English", "French", "Arabic"],
        location: "Casablanca, Morocco",
        stats: [
            { value: "5", label: "Consulting & Engineering Roles" },
            { value: "38", label: "Data Quality Rules" },
            { value: "14", label: "Tables Profiled" }
        ]
    },
    experiences: [
        {
            position: "Data Quality & Financial Analytics Consultant",
            company: "Tawuniya",
            project: "Oracle Cloud migration",
            period: "Jul 2026 - Dec 2026",
            location: "Riyadh, Saudi Arabia",
            logo: asset("/images/tawuniya.jpg"),
            description: "Built a financial data quality console on Oracle APEX and ATP after the ERP migration to Oracle Fusion.",
            responsibilities: [
                "Finance dashboards for statements, aging, liabilities, write-offs and premium-to-cash",
                "AP/AR variance analysis against the general ledger",
                "38 data quality rules across 14 tables, with corrections pushed to Oracle Fusion",
                "Scheduled procedures automate checks and daily profiling"
            ],
            technologies: ["Oracle APEX", "Oracle ATP", "Oracle Fusion", "PL/SQL", "Financial Analytics", "Data Quality"]
        },
        {
            position: "Data & Analytics Consultant",
            company: "CDG Capital",
            project: "",
            period: "May 2026 - Jul 2026",
            location: "Casablanca, Morocco",
            logo: asset("/images/cdg-capital.png"),
            description: "Prepared and modeled data in SQL and built interactive Power BI dashboards.",
            responsibilities: [
                "Modeled business data for reporting",
                "Created DAX measures and KPI calculations"
            ],
            technologies: ["SQL", "Power BI", "DAX", "Data Modeling", "KPI Reporting"]
        },
        {
            position: "Data & Analytics Consultant",
            company: "ACAPS",
            project: "",
            period: "Mar 2026 - Apr 2026",
            location: "Rabat, Morocco",
            logo: asset("/images/acaps.png"),
            description: "Built a Python data mapper for MongoDB databases.",
            responsibilities: [
                "Automatically discovered schemas and collections",
                "Identified fields and relationships",
                "Generated data cartography for each database"
            ],
            technologies: ["Python", "MongoDB", "Data Discovery", "Data Cartography", "Schema Mapping"]
        },
        {
            position: "Data & AI Engineer Intern",
            company: "SBI Africa Group",
            project: "Smart DataOps Copilot PFE",
            period: "Feb 2026 - May 2026",
            location: "Casablanca, Morocco",
            logo: asset("/images/SBI.webp"),
            description: "Built Smart DataOps Copilot to automate end-to-end Microsoft Fabric monitoring.",
            responsibilities: [
                "Collected execution logs into Bronze, Silver and Gold Lakehouse layers",
                "Built a star-schema Warehouse and DAX semantic model for 9 Power BI pages",
                "Configured Teams and email alerts with Data Activator and Power Automate",
                "Built an LLM agent for SQL generation, RAG, root-cause analysis, forecasting and runbooks"
            ],
            technologies: ["Microsoft Fabric", "PySpark", "FastAPI", "LLM", "RAG", "ChromaDB", "Power BI", "DAX", "Data Activator", "Power Automate"]
        },
        {
            position: "Data Engineering Intern",
            company: "Attijariwafa Bank",
            project: "",
            period: "Jul 2025 - Sep 2025",
            location: "Casablanca, On-site",
            logo: asset("/images/awb.webp"),
            description: "Built a complete data pipeline from NiFi to HDFS to Spark to PostgreSQL to Grafana to centralize sales data.",
            responsibilities: [
                "Built complete data pipeline NiFi to HDFS to Spark to PostgreSQL to Grafana to centralize sales data",
                "Implemented Random Forest for profit prediction and Isolation Forest for anomaly detection",
                "Delivered Grafana dashboards with KPIs: sales income, units sold, customer distribution by region, age, gender, time"
            ],
            technologies: ["Apache NiFi", "HDFS", "PySpark", "XGBoost", "Grafana", "Streamlit", "PostgreSQL", "Random Forest", "Isolation Forest"]
        },
        {
            position: "Machine Learning Intern",
            company: "Atlas Cloud Services",
            project: "",
            period: "Jul 2024 - Aug 2024",
            location: "Ben Guerir, Hybrid",
            logo: asset("/images/atlas-cloud.png"),
            description: "Designed an anomaly detection system for Fortigate network security logs.",
            responsibilities: [
                "Designed anomaly detection system for Fortigate network security logs",
                "Classified DDoS attacks, brute force attempts, port scanning using Isolation Forest and K-Means",
                "Gained hands-on experience with real-world network data and proactive incident response"
            ],
            technologies: ["Isolation Forest", "K-Means", "Python", "Network Security", "Cybersecurity", "ML"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Smart DataOps Copilot — Microsoft Fabric",
            category: "Data Engineering / AI",
            featured: true,
            technologies: "Microsoft Fabric, Python, PySpark, T-SQL, FastAPI, Power BI, Groq API (LLaMA 3.3), ChromaDB, D3.js, Power Automate, Azure OpenAI",
            image: asset("/images/smart-dataops-copilot.png"),
            description: "Built an intelligent monitoring platform that transforms how DataOps teams understand pipeline failures. The system automatically detects issues, explains root causes using LLMs with RAG, and delivers AI-generated remediation steps through Teams and email — all within Microsoft Fabric.",
            highlights: [
                "9 interactive Power BI dashboards providing continuous visibility into pipeline health, capacity usage, storage evolution, and dataset freshness",
                "Conversational DataOps Agent (FastAPI + LLaMA 3.3) that answers natural language questions, generates incident diagnoses, produces interactive D3.js charts, automated runbooks, failure forecasts, and PDF reports",
                "Intelligent alerting system with AI-enriched notifications that surfaces root cause and suggested fixes automatically"
            ],
            link: "https://github.com/mreckah/DataOps-Agent"
        },
        {
            id: 2,
            title: "Remedy — AI Healthcare Assistant",
            category: "AI / Healthcare",
            featured: false,
            technologies: "ResNet50, Llama-3.3-70b, Whisper AI, ChromaDB, FastAPI, Python",
            image: asset("/images/remedy.png"),
            description: "Developed an AI-powered healthcare application that provides personalized skin health analysis through natural conversation. The system combines computer vision, language models, and voice interaction to deliver accessible medical insights and automated report generation.",
            link: ""
        },
        {
            id: 3,
            title: "Amazon Delivery Data Pipeline",
            category: "Data Engineering / ML",
            featured: false,
            technologies: "HDFS, Spark, PostgreSQL, Grafana, Logistics, ML",
            image: asset("/images/delivery-project.gif"),
            description: "Developed a distributed data pipeline processing millions of delivery records. Implemented a predictive model for delivery time estimation and built comprehensive dashboards for performance analysis across agents and traffic patterns.",
            link: "https://github.com/mreckah/DeliveryPipeline"
        },
        {
            id: 4,
            title: "Souk Platform",
            category: "Hackathon — 3rd Place",
            featured: false,
            technologies: "Accessibility, AI Chatbot, E-commerce, Hackathon",
            image: asset("/images/souk-platform.png"),
            description: "Inclusive e-commerce platform integrating AI chatbot functionality with accessibility-focused navigation design, making online shopping accessible to all users.",
            link: ""
        }
    ],
    dashboards: [
        {
            title: "Meridian Watch Sales & Catalogue Dashboard",
            description: "Luxury watch sales/inventory analytics (units, revenue, sell-through) plus an interactive catalogue with per-watch specs.",
            image: asset("/images/dash1.png"),
            link: "https://fair-delta-6321ff49ab-southafricanorth.webapp.fabricapps.net/"
        },
        {
            title: "Insurance Finance & Receivables Dashboard",
            description: "Power BI suite for a multi-line European insurer, FY2018–FY2025: underwriting performance, receivables ageing, legacy write-off analysis across 9 markets.",
            image: asset("/images/dash2.png"),
            link: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZmZiZDdkZWMtMmMxNS00YmVjLWFkODQtMzhlMjAwYWI5Y2FiIiwidCI6IjBiOWVkNzk4LWViMDgtNDc3ZS1hNmEzLTAwZTBjMTZlMjBjOSJ9"
        },
        {
            title: "HR Attrition Intelligence Dashboard",
            description: "Company-wide attrition view: who is leaving, department/role breakdown, and drivers like pay, satisfaction, tenure, and workload.",
            image: asset("/images/dash3.png"),
            link: "https://app.fabric.microsoft.com/view?r=eyJrIjoiOGE1NDMxZWMtMzFjNy00MTk4LWJiYTgtMGZmOTExNGNhNWMxIiwidCI6IjBiOWVkNzk4LWViMDgtNDc3ZS1hNmEzLTAwZTBjMTZlMjBjOSJ9"
        },
        {
            title: "Superstore Sales & Profit Dashboard",
            description: "Store performance by region, category, and product: sales/profit sources, loss-making products, and discount impact.",
            image: asset("/images/dash4.png"),
            link: "https://app.fabric.microsoft.com/view?r=eyJrIjoiODczMjMyYzQtNjQwYi00MzlkLWJiOWYtMDZkOTczMTI0NGRmIiwidCI6IjBiOWVkNzk4LWViMDgtNDc3ZS1hNmEzLTAwZTBjMTZlMjBjOSJ9"
        },
        {
            title: "Netflix Customer Engagement & Churn Analytics Dashboard",
            description: "Engagement, subscription performance, and churn trends, with retention drivers and user behavior analysis.",
            image: asset("/images/dash5.png"),
            link: "https://app.fabric.microsoft.com/view?r=eyJrIjoiZmQ4YmMyNzItNTdjNS00NWU0LWEwZTctYmMzZmIyODQ4ZTQ4IiwidCI6IjBiOWVkNzk4LWViMDgtNDc3ZS1hNmEzLTAwZTBjMTZlMjBjOSJ9"
        },
        {
            title: "Premier League FPL Stats Dashboard",
            description: "Fantasy Premier League 2025-26 stats from the official API: player points, form, cost, and injury data across teams/players/arborescence pages.",
            image: asset("/images/dash6.png"),
            link: "https://app.fabric.microsoft.com/view?r=eyJrIjoiODQ0OTlhMWMtZjgxZC00NzA3LTkwMTYtMWU0YWY0NzE2NGZjIiwidCI6IjBiOWVkNzk4LWViMDgtNDc3ZS1hNmEzLTAwZTBjMTZlMjBjOSJ9"
        }
    ],
    contact: {
        email: "m.reckahwalt@gmail.com",
        phone: "+212 674-807105",
        location: "Casablanca, Maroc",
        github: "https://github.com/mreckah",
        linkedin: "https://linkedin.com/in/nabbar-oussama"
    },
    whatIDo: [
        {
            title: "DATA CONSULTANT",
            description: "Data quality, reconciliation & financial analytics",
            details: "Delivering post-migration data quality, ledger reconciliation, data profiling and financial reporting for enterprise clients.",
            tools: ["Oracle APEX", "Oracle ATP", "Oracle Fusion", "PL/SQL", "SQL", "Data Quality", "Data Profiling", "Ledger Reconciliation"]
        },
        {
            title: "DATA ANALYST",
            description: "Dashboards, real-time analytics & reporting",
            details: "Building Power BI and Grafana dashboards, real-time intelligence pipelines with KQL and Eventstreams, turning raw data into decisions.",
            tools: ["Power BI", "Grafana", "D3.js", "KQL", "Streamlit", "OneLake", "Real-Time Intelligence", "PostgreSQL", "MongoDB"]
        },
        {
            title: "AI ENGINEER",
            description: "LLM copilots & predictive machine learning",
            details: "Building LLM-powered copilots with RAG, and predictive ML models for anomaly detection and forecasting.",
            tools: ["LLaMA 3.3", "Groq API", "RAG", "ChromaDB", "FastAPI Agents", "Whisper AI", "Random Forest", "Isolation Forest", "XGBoost", "ResNet50"]
        }
    ],
    skillCategories: [
        {
            title: "Cloud & Data Platforms",
            items: ["Microsoft Fabric", "Lakehouse", "Warehouse", "Oracle APEX", "Oracle ATP", "Oracle Fusion", "OneLake"]
        },
        {
            title: "Microsoft Fabric",
            items: ["Lakehouse", "Warehouse", "Eventhouse", "Eventstreams", "Pipelines", "Copy Jobs", "Data Activator", "KQL", "Semantic Models", "Power BI Dashboards", "Real-Time Intelligence", "OneLake"]
        },
        {
            title: "Data Engineering",
            items: ["ETL/ELT", "Medallion Architecture", "Apache Spark", "Apache Kafka", "Apache NiFi", "Hadoop / HDFS", "T-SQL", "PL/SQL"]
        },
        {
            title: "Data Quality",
            items: ["Great Expectations", "Quality Rule Engines", "Data Profiling", "Data Cleansing", "Ledger Reconciliation"]
        },
        {
            title: "AI and LLM",
            items: ["LLaMA 3.3", "Groq API", "RAG", "ChromaDB", "Prompt Engineering", "FastAPI Agents", "Whisper AI"]
        },
        {
            title: "Machine Learning",
            items: ["Random Forest", "Isolation Forest", "XGBoost", "K-Means", "ResNet50", "Anomaly Detection", "Predictive Analytics"]
        },
        {
            title: "Databases",
            items: ["PostgreSQL", "MongoDB", "SQL", "OneLake"]
        },
        {
            title: "Visualization",
            items: ["Power BI", "Grafana", "D3.js", "Streamlit"]
        },
        {
            title: "Programming",
            items: ["Python", "T-SQL", "PySpark", "JavaScript"]
        },
        {
            title: "DevOps",
            items: ["Docker", "Git", "Power Automate", "CI/CD"]
        }
    ],
    certifications: [
        {
            code: "AWS",
            logo: asset("/images/aws.webp"),
            issuer: "Amazon Web Services",
            title: "AWS Academy Graduate - Data Engineering",
            date: "Jan 2026",
            link: "https://www.credly.com/badges/2e2c6aff-9211-4872-8095-50deae9c6407/print"
        },
        {
            code: "AWS",
            logo: asset("/images/aws.webp"),
            issuer: "Amazon Web Services",
            title: "AWS Academy Graduate - Cloud Foundations",
            date: "Jan 2026",
            link: "https://www.credly.com/badges/9f997453-12aa-448a-893c-0057e1b5875e"
        },
        {
            code: "CISCO",
            logo: asset("/images/cisco.jpg"),
            issuer: "Cisco",
            title: "Cisco CyberOps Associate",
            date: "Jan 2026",
            link: "https://www.credly.com/badges/a9f36067-5966-42cb-b847-c4208c494190/linked_in_profile"
        },
        {
            code: "DB",
            logo: asset("/images/databricks.png"),
            issuer: "Databricks",
            title: "Databricks AI Agent Fundamentals",
            date: "May 2026",
            link: "https://credentials.databricks.com/7d69f3b1-6159-4e7c-ab21-bd9719638316#acc.ouSFzxmP"
        },
        {
            code: "DB",
            logo: asset("/images/databricks.png"),
            issuer: "Databricks",
            title: "Databricks Generative AI Fundamentals",
            date: "May 2026",
            link: "https://credentials.databricks.com/e170b0be-7a2c-4326-938f-bec191afd91a"
        },
        {
            code: "DB",
            logo: asset("/images/databricks.png"),
            issuer: "Databricks",
            title: "Databricks Fundamentals",
            date: "May 2026",
            link: "https://credentials.databricks.com/45515025-3ee2-43e7-8ae3-43b8e5282f45"
        }
    ]
};
