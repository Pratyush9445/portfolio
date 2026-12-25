export const profile = {
  name: 'Pratyush Purwar',
  role: 'Software Engineer',
  location: 'India',
  studyLocation: 'Chennai, Tamil Nadu',
  timeZone: 'Asia/Kolkata',
  email: 'er.purwarpratyush@gmail.com',
  phone: '+91 86040 29445',

  availability: {
    open: true,
    short: 'Open to internships and engineering roles',
    detail: 'Backend, data or applied AI. Remote, or based in India.',
  },

  hero: {
    headline: [
      { verb: 'build', figure: 'exploded', caption: 'Scalable applications, taken apart to the layer that matters.' },
      { verb: 'automate', figure: 'slow', caption: 'Pipelines that carry the work, with a gate for every check.' },
      { verb: 'scale', figure: 'terrain', caption: 'Infrastructure that rises where the load is.' },
    ],
    support:
      'Pratyush Purwar is a Software Engineer focused on building scalable applications, intelligent data systems, and reliable cloud infrastructure.',
  },

  about: {
    intro:
      'I build backend systems, data pipelines and APIs, and lately the AI workflows and dashboards that sit on top of them.',
    more:
      'I study Computer Science Engineering at Vellore Institute of Technology in Chennai. Outside coursework I build things end to end: a full-stack marketing platform, and an explainable AI system that detects driver drowsiness and shows its reasoning.',
    philosophy: {
      title: 'Show the reasoning',
      body: 'A result nobody can question is hard to trust. I prefer systems that can explain an answer, from a query plan to a SHAP value.',
    },
    approach: ['Find the question behind the request', 'Measure before changing anything', 'Ship the smallest end-to-end version', 'Automate whatever I did twice'],
    objective: 'An engineering role on a product team where backend, data and cloud work meet.',
    interests: ['Backend systems', 'Data pipelines', 'Explainable AI', 'Cloud infrastructure', 'Developer tooling'],
    learning: ['Kubernetes', 'Terraform', 'Apache Kafka', 'PySpark', 'dbt', 'Snowflake', 'FastAPI', 'LangChain'],
  },
} as const;
