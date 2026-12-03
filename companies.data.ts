export interface Company {
  name: string;
  city: string;
  dept: 'IT' | 'BPO';
  openings: string[];
}

// SAMPLE DATA - நீங்களே edit பண்ணி உண்மையான companies / openings சேர்த்துக்கோங்க
export const COMPANIES: Company[] = [
  { name: 'Zoho', city: 'Chennai', dept: 'IT', openings: ['Frontend Developer', 'Member Technical Staff'] },
  { name: 'Freshworks', city: 'Chennai', dept: 'IT', openings: ['UI Engineer', 'QA Engineer'] },
  { name: 'TCS', city: 'Chennai', dept: 'IT', openings: ['Systems Engineer', 'Web Developer'] },
  { name: 'Concentrix', city: 'Chennai', dept: 'BPO', openings: ['Customer Support Associate', 'Tamil Voice Process'] },
  { name: 'Firstsource', city: 'Chennai', dept: 'BPO', openings: ['Process Associate'] },

  { name: 'Zoho', city: 'Madurai', dept: 'IT', openings: ['Software Developer Trainee'] },
  { name: 'HCL Technologies', city: 'Madurai', dept: 'IT', openings: ['Graduate Engineer Trainee'] },
  { name: 'Sutherland', city: 'Madurai', dept: 'BPO', openings: ['Voice Support Executive'] },

  { name: 'Cognizant', city: 'Coimbatore', dept: 'IT', openings: ['Programmer Analyst Trainee'] },
  { name: 'KGISL', city: 'Coimbatore', dept: 'IT', openings: ['React Developer', 'Angular Developer'] },
  { name: 'Teleperformance', city: 'Coimbatore', dept: 'BPO', openings: ['Customer Care Executive'] },

  { name: 'Infosys', city: 'Bengaluru', dept: 'IT', openings: ['Systems Engineer', 'Frontend Developer'] },
  { name: 'Wipro', city: 'Bengaluru', dept: 'IT', openings: ['Project Engineer'] },
  { name: 'Flipkart', city: 'Bengaluru', dept: 'IT', openings: ['SDE-1 (UI)'] },
  { name: 'Genpact', city: 'Bengaluru', dept: 'BPO', openings: ['Process Associate', 'Chat Support'] },
];
