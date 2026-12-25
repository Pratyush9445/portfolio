import type { Certification } from './types';

type Seed = [id: string, title: string, provider: string, topic: string];

const blank = { date: null, credentialId: null, image: null, verifyUrl: null };

/** Programs listed on the previous portfolio. Add dates, IDs, images and links as they are confirmed. */
const earned: Seed[] = [
  ['tata-genai', 'Generative AI Job Simulation', 'Tata', 'AI'],
  ['british-airways-ds', 'Data Science Job Simulation', 'British Airways', 'Data'],
  ['deloitte-da', 'Data Analytics Job Simulation', 'Deloitte', 'Data'],
  ['skyscanner-fe', 'Front-End Engineering Job Simulation', 'Skyscanner', 'Software'],
  ['internshala-da', 'Data Analytics', 'Internshala', 'Data'],
  ['nptel-ie', 'Incubation and Entrepreneurship', 'NPTEL', 'Business'],
];

/**
 * Course templates. To use one, copy its row into the main list below and set
 * status 'in-progress' (shown under Currently Learning) or 'earned', plus published: true.
 */
const templates: Seed[] = [
  ['aws-cloud', 'AWS Cloud Computing', 'AWS', 'Cloud'],
  ['devops', 'DevOps Engineering', 'Udemy', 'Cloud'],
  ['docker-k8s', 'Docker and Kubernetes', 'Udemy', 'Cloud'],
  ['terraform', 'Terraform', 'Udemy', 'Cloud'],
  ['python', 'Python Programming', 'Coursera', 'Software'],
  ['data-eng', 'Data Engineering', 'Databricks', 'Data'],
  ['snowflake-dbt', 'Snowflake and dbt', 'Snowflake', 'Data'],
  ['ml', 'Machine Learning', 'Coursera', 'AI'],
  ['genai', 'Generative AI', 'Google Cloud', 'AI'],
  ['claude-code', 'Claude Code', 'Anthropic', 'AI'],
  ['prompting', 'Prompt Engineering', 'Anthropic', 'AI'],
  ['agents', 'AI Agents', 'IBM', 'AI'],
  ['dbms', 'Database Management Systems', 'MongoDB University', 'Data'],
  ['cloud-security', 'Cloud Security', 'Microsoft Azure', 'Cloud'],
  ['cybersecurity', 'Networking and Security', 'Cisco', 'Cloud'],
  ['software-eng', 'Software Engineering', 'NPTEL', 'Software'],
];

export const certifications: Certification[] = [
  ...earned.map(([id, title, provider, topic]): Certification => ({
    ...blank, id, title, provider, topic, status: 'earned', published: true,
  })),
  ...templates.map(([id, title, provider, topic]): Certification => ({
    ...blank, id, title, provider, topic, status: 'planned', published: false,
  })),
];
