import type { Experience } from './types';

/**
 * Entries with `published: false` are drafts. The build strips them, so they never
 * reach the public bundle. Run with VITE_SHOW_DRAFTS=true to preview them locally.
 * Before publishing a draft: confirm the title, dates, location and every line below.
 */
export const experience: Experience[] = [
  {
    id: 'unessa-foundation',
    company: 'Unessa Foundation',
    title: 'Data Engineer Intern',
    employmentType: 'Internship',
    start: '2026-04',
    end: '2026-06',
    location: 'Remote',
    published: true,
    summary: 'Turned raw data into reports and recommendations that people used to make real decisions.',
    responsibilities: [
      'Interpreted raw datasets and worked through analytical problems hands-on.',
      'Turned the findings into reports and recommendations.',
      'Optimized SQL queries to speed up data retrieval.',
    ],
    stack: ['SQL', 'Data analysis', 'Reporting'],
    achievements: [
      {
        situation: 'Reports depended on raw data that had to be queried first.',
        task: 'Shorten the time between a question and its answer.',
        action: 'Reworked the SQL queries behind the retrieval step.',
        result: 'Faster data retrieval and a shorter path from question to answer.',
      },
    ],
    links: [],
  },
  {
    id: 'metaoptimus-sde-intern',
    company: 'MetaOptimus',
    title: 'Software Development Engineer Intern',
    employmentType: 'Internship',
    start: null,
    end: null,
    location: null,
    published: false,
    summary: 'Full-stack development, from responsive interfaces to containerized deployment.',
    responsibilities: [
      'Develop responsive full-stack web applications using React, TypeScript and Node.js.',
      'Design REST APIs and integrate third-party services.',
      'Containerize applications using Docker.',
      'Configure automated CI/CD pipelines using GitHub Actions.',
      'Deploy applications on cloud infrastructure.',
      'Improve application performance and code quality.',
      'Implement automated testing and vulnerability remediation.',
      'Collaborate using Git and Agile development practices.',
    ],
    stack: ['React', 'TypeScript', 'Python', 'Node.js', 'Docker', 'AWS', 'GitHub Actions', 'MongoDB', 'REST APIs'],
    achievements: [],
    links: [{ label: 'metaoptimus.in', href: 'https://metaoptimus.in' }],
  },
  {
    id: 'umesa-foundation-data-engineer-intern',
    company: 'Umesa Foundation',
    title: 'Data Engineer Intern',
    employmentType: 'Internship',
    start: null,
    end: null,
    location: null,
    published: false,
    summary: 'Python and SQL pipelines, from ingestion through to reporting.',
    responsibilities: [
      'Develop Python-based ETL and ELT pipelines.',
      'Process and transform structured and semi-structured datasets.',
      'Create SQL-based data transformation workflows.',
      'Build analytical data models using Snowflake and dbt.',
      'Implement data quality and validation checks.',
      'Automate recurring data processing tasks.',
      'Create reporting dashboards.',
      'Optimize data ingestion and transformation workflows.',
    ],
    stack: ['Python', 'SQL', 'Snowflake', 'dbt', 'Pandas', 'PySpark', 'Airflow', 'PostgreSQL', 'Git'],
    achievements: [],
    links: [],
  },
];
