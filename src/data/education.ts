import type { EducationEntry } from './types';

/** Leave `score` null to hide it. */
export const education: EducationEntry[] = [
  {
    id: 'vit',
    institution: 'Vellore Institute of Technology',
    qualification: 'B.Tech',
    specialization: 'Computer Science Engineering',
    start: '2024-07',
    end: '2028-07',
    location: 'Chennai, Tamil Nadu',
    score: { label: 'CGPA', value: '8.57' },
    coursework: [],
    projects: [{ label: 'XAI-Based Driver Drowsiness Detection', slug: 'driver-drowsiness-detection' }],
    published: true,
  },
  {
    id: 'dps-kalyanpur',
    institution: 'Delhi Public School Kalyanpur',
    qualification: 'Senior Secondary, CBSE',
    specialization: null,
    start: '2019-03',
    end: '2023-04',
    location: 'Kanpur, Uttar Pradesh',
    score: { label: 'Percentage', value: '94%' },
    coursework: [],
    projects: [],
    published: true,
  },
];
