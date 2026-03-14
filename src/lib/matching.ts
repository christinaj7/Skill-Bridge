import { MOCK_SKILLS, MOCK_TASKS } from "./mock-data";

export interface Student {
  name: string;
  skills: string[];
}

export function matchStudentToTasks(studentSkills: string[]) {
  return MOCK_TASKS.map(task => {
    const matchedSkills = task.requirements.filter(req => 
      studentSkills.some(s => s.toLowerCase() === req.toLowerCase())
    );
    const score = (matchedSkills.length / task.requirements.length) * 100;
    return {
      ...task,
      matchScore: Math.round(score),
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}
