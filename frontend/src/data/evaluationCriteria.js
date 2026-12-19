
const evaluationCriteria = [
  {
    id: "visual-design",
    name: "Visual Design and UX",
    description: "Theme fit, layout, readability, motion, and overall ease of use.",
    maxScore: 10,
    weight: 30,
  },
  {
    id: "functionality",
    name: "Functionality",
    description: "Does the main project journey work clearly from beginning to end?",
    maxScore: 10,
    weight: 25,
  },
  {
    id: "problem-understanding",
    name: "Problem Understanding",
    description: "Clarity of the problem and quality of the proposed solution.",
    maxScore: 10,
    weight: 15,
  },
  {
    id: "code-documentation",
    name: "Code and Documentation",
    description: "Repository structure, implementation quality, commits, and README.",
    maxScore: 10,
    weight: 15,
  },
  {
    id: "presentation",
    name: "Presentation",
    description: "Clarity of the explanation and contribution of each team member.",
    maxScore: 10,
    weight: 15,
  },
];

export default evaluationCriteria;
export { evaluationCriteria };
