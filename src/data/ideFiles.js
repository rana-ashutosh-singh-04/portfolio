/**
 * Virtual file system and Activity Bar metadata for Section 02 (VS Code Workspace).
 */
export const IDE_FILES = {
  'about.java': {
    badge: 'J',
    badgeClass: 'text-[#F89820]',
    raw: `// Career objective & Java-first engineering philosophy
package dev.ranaashutosh.portfolio;

public class AboutRana {
    private final String name = "Rana Ashutosh Singh";
    private final String degree = "B.Tech CSE (RGPV, 2024-2028)";
    private final String college = "Technocrats Institute of Technology - Excellence, Bhopal";
    private final String semester = "5th Semester";
    private final double cgpa = 7.3;

    public String careerObjective() {
        return "Build reliable Java backends & production MERN apps "
             + "backed by 500+ DSA problems and clean system design.";
    }

    public String[] focusTargets() {
        return new String[] { "SWE Internships", "Full-Stack MERN", "TCS CodeVita 2026" };
    }
}`
  },
  'education.json': {
    badge: '{}',
    badgeClass: 'text-[#F1C40F]',
    raw: `{
  "degree": "Bachelor of Technology in Computer Science Engineering",
  "university": "RGPV Bhopal",
  "institution": "Technocrats Institute of Technology - Excellence, Bhopal",
  "duration": "2024 - 2028",
  "currentSemester": 5,
  "cgpa": 7.3,
  "coreCoursework": [
    "Data Structures",
    "Analysis of Algorithms",
    "Object-Oriented Programming (OOP)",
    "DBMS",
    "Operating Systems"
  ]
}`
  },
  'stack.config.js': {
    badge: 'JS',
    badgeClass: 'text-[#F7DF1E]',
    raw: `// Categorized technical architecture for Rana Ashutosh Singh
export const stackConfig = {
  programmingLanguages: ["Java (Primary)", "C++", "JavaScript (ES6+)", "HTML5", "CSS3"],
  frameworksAndLibraries: ["React.js", "Vite", "Node.js", "Express.js", "Tailwind CSS"],
  databasesAndCoreCS: [
    "MongoDB",
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
    "REST API Design",
    "System Architecture"
  ],
  developerTools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "API Testing & Integration"]
};`
  },
  'contact.sh': {
    badge: '$',
    badgeClass: 'text-[#38D399]',
    raw: `#!/usr/bin/env bash
# Direct developer endpoints for Rana Ashutosh Singh

export LOCATION="Bhopal, India"
export EMAIL="singhranaashutosh6@gmail.com"
export PHONE="+91 6202285568"
export PORTFOLIO="https://ranaashutoshsinghrajput.vercel.app/"

# Competitive & Code Profiles
open "https://github.com/rana-ashutosh-singh-04"
open "https://linkedin.com/in/rana-ashutosh-singh-416420322"
open "https://leetcode.com/u/ranaashutosh_singhrajput/"
open "https://www.codechef.com/users/solar_boat_36"`
  }
};

export const IDE_SIDEBAR_PANELS = {
  git: [
    { label: 'BRANCH', value: 'main*' },
    { label: 'REPOS', value: 'Zerodha · WanderLust · Finova' },
    { label: 'STATUS', value: 'Clean working tree' }
  ],
  extensions: [
    { label: 'JAVA PACK', value: 'Java (Primary) · OOP · DSA' },
    { label: 'MERN SUITE', value: 'React · Vite · Node · MongoDB' },
    { label: 'API CLIENT', value: 'Postman · Vercel · Git' }
  ]
};
