export const MAJORS = ['Computer Science', 'Business Administration', 'Psychology'] as const;

export type Major = (typeof MAJORS)[number];

export const GRADES = {
  'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0,
} as const;

export type Grade = keyof typeof GRADES;

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  grade: Grade;
}

export interface CourseRequirement {
  code: string;
  name: string;
  credits: number;
}

export interface CreditRequirement {
  name: string;
  requiredCredits: number;
  // Optional: specify a list of valid course prefixes
  validPrefixes?: string[];
}

export interface RequirementCategory {
  id: string;
  name: string;
  requirements: (CourseRequirement | CreditRequirement)[];
}

export interface Degree {
  totalCredits: number;
  categories: RequirementCategory[];
}

export const DEGREE_REQUIREMENTS: Record<Major, Degree> = {
  'Computer Science': {
    totalCredits: 120,
    categories: [
      {
        id: 'core',
        name: 'Core Requirements',
        requirements: [
          { code: 'CS101', name: 'Introduction to Programming', credits: 3 },
          { code: 'CS201', name: 'Data Structures', credits: 3 },
          { code: 'CS250', name: 'Computer Architecture', credits: 3 },
          { code: 'CS301', name: 'Algorithms', credits: 3 },
          { code: 'CS350', name: 'Operating Systems', credits: 3 },
          { code: 'CS401', name: 'Software Engineering', credits: 3 },
        ],
      },
      {
        id: 'math',
        name: 'Mathematics Requirements',
        requirements: [
          { code: 'MATH150', name: 'Calculus I', credits: 4 },
          { code: 'MATH151', name: 'Calculus II', credits: 4 },
          { code: 'MATH220', name: 'Discrete Mathematics', credits: 3 },
        ],
      },
      {
        id: 'cs-electives',
        name: 'Computer Science Electives',
        requirements: [
          { name: 'CS Upper-Level Electives', requiredCredits: 12, validPrefixes: ['CS3', 'CS4'] },
        ],
      },
      {
        id: 'gen-ed',
        name: 'General Education',
        requirements: [
          { name: 'Humanities & Arts', requiredCredits: 9 },
          { name: 'Social Sciences', requiredCredits: 9 },
          { name: 'Natural Sciences', requiredCredits: 8 },
        ]
      }
    ],
  },
  'Business Administration': {
    totalCredits: 120,
    categories: [
      {
        id: 'core',
        name: 'Business Core',
        requirements: [
            { code: 'ACCT201', name: 'Principles of Financial Accounting', credits: 3 },
            { code: 'ACCT202', name: 'Principles of Managerial Accounting', credits: 3 },
            { code: 'ECON201', name: 'Principles of Microeconomics', credits: 3 },
            { code: 'ECON202', name: 'Principles of Macroeconomics', credits: 3 },
            { code: 'MGMT301', name: 'Principles of Management', credits: 3 },
            { code: 'MKTG301', name: 'Principles of Marketing', credits: 3 },
        ],
      },
       {
        id: 'bus-electives',
        name: 'Business Electives',
        requirements: [
            { name: 'Business Upper-Level Electives', requiredCredits: 15, validPrefixes: ['FIN', 'MGMT', 'MKTG'] },
        ]
       }
    ],
  },
  'Psychology': {
    totalCredits: 120,
    categories: [
      {
        id: 'core',
        name: 'Psychology Core',
        requirements: [
            { code: 'PSY101', name: 'Introduction to Psychology', credits: 3 },
            { code: 'PSY205', name: 'Research Methods in Psychology', credits: 4 },
            { code: 'PSY310', name: 'Cognitive Psychology', credits: 3 },
            { code: 'PSY320', name: 'Social Psychology', credits: 3 },
        ]
      },
      {
        id: 'psy-electives',
        name: 'Psychology Electives',
        requirements: [
          { name: 'Psychology Electives', requiredCredits: 18, validPrefixes: ['PSY'] },
        ]
      }
    ],
  },
};
