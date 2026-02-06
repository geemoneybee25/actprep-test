import { Domain, Skill, SkillStatus, TestResult } from './types';

export const calculateStatus = (p: number): SkillStatus => {
  if (p < 0.40) return SkillStatus.NOT_READY;
  if (p < 0.85) return SkillStatus.LEARNING;
  return SkillStatus.MASTERED;
};

const ENGLISH_SKILL_CATEGORIES: Record<string, string> = {
  "Subject-Verb Agreement": "Usage and Mechanics",
  "Pronoun Agreement": "Usage and Mechanics",
  "Verb Tense": "Usage and Mechanics",
  "Comma Usage": "Usage and Mechanics",
  "Apostrophes": "Usage and Mechanics",
  "Sentence Structure": "Usage and Mechanics",
  "Run-ons and Fragments": "Usage and Mechanics",
  "Misplaced Modifiers": "Usage and Mechanics",
  "Parallel Structure": "Usage and Mechanics",
  "Strategy": "Rhetorical Skills",
  "Organization": "Rhetorical Skills",
  "Style": "Rhetorical Skills",
  "Transitions": "Rhetorical Skills",
  "Relevance": "Rhetorical Skills"
};

const MATH_SKILL_CATEGORIES: Record<string, string> = {
  "Pre-Algebra Fundamentals": "Pre-Algebra",
  "Fractions and Decimals": "Pre-Algebra",
  "Ratios and Proportions": "Pre-Algebra",
  "Percentages": "Pre-Algebra",
  "Linear Equations": "Elementary Algebra",
  "Inequalities": "Elementary Algebra",
  "Systems of Equations": "Elementary Algebra",
  "Exponents": "Elementary Algebra",
  "Quadratic Equations": "Intermediate Algebra",
  "Functions": "Intermediate Algebra",
  "Matrices": "Intermediate Algebra",
  "Logarithms": "Intermediate Algebra",
  "Coordinate Geometry": "Coordinate Geometry",
  "Graphing": "Coordinate Geometry",
  "Lines and Angles": "Plane Geometry",
  "Triangles": "Plane Geometry",
  "Circles": "Plane Geometry",
  "Polygons and Area": "Plane Geometry",
  "Trigonometry": "Trigonometry"
};

const READING_SKILL_CATEGORIES: Record<string, string> = {
  "Main Ideas": "Key Ideas and Details",
  "Supporting Details": "Key Ideas and Details",
  "Sequential Events": "Key Ideas and Details",
  "Comparative Relationships": "Key Ideas and Details",
  "Author's Purpose": "Craft and Structure",
  "Point of View": "Craft and Structure",
  "Word Choice": "Craft and Structure",
  "Text Structure": "Craft and Structure",
  "Inferences": "Integration of Knowledge"
};

const SCIENCE_SKILL_CATEGORIES: Record<string, string> = {
  "Data Representation": "Interpretation of Data",
  "Reading Graphs": "Interpretation of Data",
  "Reading Tables": "Interpretation of Data",
  "Trends and Patterns": "Interpretation of Data",
  "Scientific Investigation": "Scientific Investigation",
  "Experimental Design": "Scientific Investigation",
  "Variables and Controls": "Scientific Investigation",
  "Hypothesis Testing": "Scientific Investigation",
  "Evaluation of Models": "Evaluation of Models",
  "Conflicting Viewpoints": "Evaluation of Models"
};

const ENGLISH_SKILL_NAMES = Object.keys(ENGLISH_SKILL_CATEGORIES);
const MATH_SKILL_NAMES = Object.keys(MATH_SKILL_CATEGORIES);
const READING_SKILL_NAMES = Object.keys(READING_SKILL_CATEGORIES);
const SCIENCE_SKILL_NAMES = Object.keys(SCIENCE_SKILL_CATEGORIES);

const PREREQUISITE_MAP: Record<string, string[]> = {
  "Verb Tense": ["Subject-Verb Agreement"],
  "Run-ons and Fragments": ["Sentence Structure"],
  "Misplaced Modifiers": ["Sentence Structure"],
  "Parallel Structure": ["Sentence Structure"],
  "Organization": ["Strategy"],
  "Systems of Equations": ["Linear Equations"],
  "Inequalities": ["Linear Equations"],
  "Quadratic Equations": ["Linear Equations", "Exponents"],
  "Functions": ["Linear Equations"],
  "Matrices": ["Systems of Equations"],
  "Logarithms": ["Exponents"],
  "Graphing": ["Coordinate Geometry"],
  "Circles": ["Coordinate Geometry"],
  "Trigonometry": ["Triangles"],
  "Point of View": ["Author's Purpose"],
  "Text Structure": ["Main Ideas"],
  "Inferences": ["Main Ideas", "Supporting Details"],
  "Trends and Patterns": ["Reading Graphs", "Reading Tables"],
  "Hypothesis Testing": ["Experimental Design"],
  "Conflicting Viewpoints": ["Evaluation of Models"]
};

export const generateMockPastTests = (): TestResult[] => {
  const englishBaseline = 22;
  const mathBaseline = 23;
  const readingBaseline = 21;
  const scienceBaseline = 22;
  const totalBaseline = 22;  // Composite score (average of 4 sections)

  return [
    {
      id: 'test-1',
      date: '2024-05-15T10:00:00Z',
      totalScore: totalBaseline + 3,
      englishScore: englishBaseline + 3,
      mathScore: mathBaseline + 2,
      readingScore: readingBaseline + 2,
      scienceScore: scienceBaseline + 4,
      performanceBreakdown: [
        { topic: 'Quadratic Equations', score: 70, averageScore: 80 },
        { topic: 'Comma Usage', score: 65, averageScore: 75 },
        { topic: 'Data Representation', score: 60, averageScore: 72 },
      ]
    },
    {
      id: 'test-2',
      date: '2024-04-22T14:30:00Z',
      totalScore: totalBaseline - 1,
      englishScore: englishBaseline - 1,
      mathScore: mathBaseline - 1,
      readingScore: readingBaseline - 1,
      scienceScore: scienceBaseline - 1,
      performanceBreakdown: [
        { topic: 'Trigonometry', score: 55, averageScore: 75 },
      ]
    }
  ];
};

export const generateMockSkills = (): Skill[] => {
  const createSkillsForDomain = (names: string[], categories: Record<string, string>, domain: Domain) => {
    return names.map((name, index) => {
      let pMastery: number;
      
      // Fixed at Mike's intermediate level logic
      if (index < names.length * 0.3) pMastery = 0.25 + Math.random() * 0.25;
      else if (index < names.length * 0.7) pMastery = 0.55 + Math.random() * 0.25;
      else pMastery = 0.88 + Math.random() * 0.11;

      return {
        id: `${domain.toLowerCase()}-skill-${index + 1}`,
        name,
        domain,
        category: categories[name],
        pMastery: Number(pMastery.toFixed(2)),
        status: calculateStatus(pMastery),
        lastPracticed: Math.random() > 0.3 ? new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString() : null,
        attempts: Math.floor(Math.random() * 100)
      };
    });
  };

  const englishSkills = createSkillsForDomain(ENGLISH_SKILL_NAMES, ENGLISH_SKILL_CATEGORIES, Domain.ENGLISH);
  const mathSkills = createSkillsForDomain(MATH_SKILL_NAMES, MATH_SKILL_CATEGORIES, Domain.MATH);
  const readingSkills = createSkillsForDomain(READING_SKILL_NAMES, READING_SKILL_CATEGORIES, Domain.READING);
  const scienceSkills = createSkillsForDomain(SCIENCE_SKILL_NAMES, SCIENCE_SKILL_CATEGORIES, Domain.SCIENCE);
  
  const allSkills = [...englishSkills, ...mathSkills, ...readingSkills, ...scienceSkills];

  return allSkills.map(skill => {
    const prereqNames = PREREQUISITE_MAP[skill.name];
    if (prereqNames) {
      const prereqIds = prereqNames.map(pName => {
        const found = allSkills.find(s => s.name === pName);
        return found ? found.id : '';
      }).filter(id => id !== '');
      
      const allPrereqsMastered = prereqIds.every(id => {
        const prereq = allSkills.find(s => s.id === id);
        return prereq && prereq.pMastery >= 0.85;
      });

      if (!allPrereqsMastered) {
        return {
          ...skill,
          prerequisites: prereqIds,
          status: SkillStatus.NOT_READY,
          pMastery: Math.min(skill.pMastery, 0.35)
        };
      }

      return { ...skill, prerequisites: prereqIds };
    }
    return skill;
  });
};

export const INITIAL_SKILLS: Skill[] = generateMockSkills();
export const MOCK_PAST_TESTS: TestResult[] = generateMockPastTests();