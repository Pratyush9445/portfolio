import type { Skill, SkillGroup, SkillLevel } from './types';

/**
 * Levels, not percentages:
 *   proficient  listed as a working skill on Pratyush's portfolio
 *   applied     used in a project shown on this site
 *   learning    being studied now, mostly through the design studies
 * `icon` is a Simple Icons slug. Run `npm run icons` after adding one.
 */
const s = (level: SkillLevel) => (name: string, icon?: string, note?: string): Skill => ({ name, level, icon, note });
const P = s('proficient');
const A = s('applied');
const L = s('learning');

export const levelMeta: Record<SkillLevel, { label: string; description: string }> = {
  proficient: { label: 'Proficient', description: 'Part of the working toolkit' },
  applied: { label: 'Used in projects', description: 'Applied in a project on this site' },
  learning: { label: 'Learning', description: 'Being studied now' },
};

export const skillGroups: SkillGroup[] = [
  { id: 'languages', title: 'Programming languages', skills: [
    P('Python', 'python'), P('Java', 'openjdk'), P('C', 'c'), P('C++', 'cplusplus'), P('JavaScript', 'javascript'), P('SQL'), L('TypeScript', 'typescript'), L('Bash', 'gnubash'),
  ] },
  { id: 'software', title: 'Software engineering', skills: [
    P('Data structures and algorithms'), P('REST APIs'), P('Unit and E2E testing'), P('Agile and Scrum'), P('Maven', 'apachemaven'), P('Gradle', 'gradle'), P('Jira', 'jira'), P('StarUML'),
    L('OOP'), L('SOLID'), L('Design patterns'), L('Low-level design'), L('High-level design'), L('Microservices'), L('Distributed systems'),
  ] },
  { id: 'frontend', title: 'Frontend', skills: [
    A('React', 'react', 'Drowsiness detection dashboard'), A('HTML5', 'html5', 'MetaOptimus'), A('CSS3', 'css', 'MetaOptimus'),
    L('Next.js', 'nextdotjs'), L('Tailwind CSS', 'tailwindcss'), L('Vite', 'vite'), L('Framer Motion', 'framer'),
  ] },
  { id: 'backend', title: 'Backend', skills: [
    P('Node.js', 'nodedotjs'), A('Google Apps Script', 'googleappsscript', 'MetaOptimus'), L('Express', 'express'), L('FastAPI', 'fastapi'), L('Flask', 'flask'), L('Spring Boot', 'springboot'),
  ] },
  { id: 'devops', title: 'DevOps and platform', skills: [
    P('Linux', 'linux'), P('Git', 'git'), P('GitHub', 'github'), P('Docker', 'docker'),
    L('Kubernetes', 'kubernetes'), L('Terraform', 'terraform'), L('Jenkins', 'jenkins'), L('GitHub Actions', 'githubactions'), L('Ansible', 'ansible'), L('Helm', 'helm'), L('Argo CD', 'argo'),
  ] },
  { id: 'cloud', title: 'Cloud', skills: [
    P('AWS'), L('Azure'), L('GCP', 'googlecloud'), L('EC2'), L('S3'), L('Lambda'), L('IAM'), L('VPC'), L('ECS'), L('EKS'), L('CloudWatch'),
  ] },
  { id: 'data', title: 'Data engineering', skills: [
    P('ETL'), P('ELT'), P('Power BI'), P('Excel'), A('Google Analytics', 'googleanalytics', 'MetaOptimus'),
    L('Snowflake', 'snowflake'), L('Databricks', 'databricks'), L('dbt'), L('Apache Spark', 'apachespark'), L('PySpark', 'apachespark'), L('Kafka', 'apachekafka'), L('Airflow', 'apacheairflow'), L('Hadoop', 'apachehadoop'), L('Delta Lake'), L('Apache Iceberg'),
  ] },
  { id: 'ai', title: 'AI and machine learning', skills: [
    P('Pandas', 'pandas'), P('NumPy', 'numpy'), A('XGBoost', undefined, 'Drowsiness detection'), A('SHAP and LIME', undefined, 'Drowsiness detection'), A('OpenCV', 'opencv', 'Drowsiness detection'), A('MediaPipe', 'mediapipe', 'Drowsiness detection'), A('Streamlit', 'streamlit', 'Drowsiness detection'),
    L('Scikit-learn', 'scikitlearn'), L('LLMs'), L('RAG'), L('AI agents'), L('LangChain', 'langchain'), L('Vector databases'),
  ] },
  { id: 'databases', title: 'Databases', skills: [P('MongoDB', 'mongodb'), L('PostgreSQL', 'postgresql'), L('MySQL', 'mysql'), L('Redis', 'redis')] },
  { id: 'security', title: 'Security and observability', skills: [
    L('Prometheus', 'prometheus'), L('Grafana', 'grafana'), L('ELK Stack', 'elasticsearch'), L('SonarQube', 'sonarqubeserver'), L('Trivy', 'trivy'), L('DevSecOps'), L('Vulnerability remediation'),
  ] },
];
