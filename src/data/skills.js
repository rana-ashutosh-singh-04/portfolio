/**
 * OS Threading & Live CPU Scheduler configuration for Section 03.
 */
export const KERNEL_META = {
  name: 'RANA-OS v5.0',
  baseClockGhz: 3.82,
  baseCtxPerSec: 1410,
  pipelineStages: ['FETCH', 'DECODE', 'EXECUTE', 'COMMIT']
};

export const SKILL_THREADS = [
  {
    id: '01',
    coreLabel: 'CORE 01',
    pid: '1024',
    status: 'EXECUTING',
    shortTag: 'JAVA / DSA',
    title: 'Core Languages',
    description: 'Algorithmic problem solving, OOP architecture, and strict-typed foundations.',
    coreLoad: 94,
    instruction: 'JVM::BinarySearch(O(log n))',
    skills: [
      { name: 'Java (Primary)', primary: true },
      { name: 'C++', primary: false },
      { name: 'JavaScript (ES6+)', primary: false },
      { name: 'HTML5', primary: false },
      { name: 'CSS3', primary: false }
    ]
  },
  {
    id: '02',
    coreLabel: 'CORE 02',
    pid: '2048',
    status: 'STREAMING',
    shortTag: 'MERN STACK',
    title: 'Full-Stack MERN',
    description: 'Modular REST services, component-driven UIs, and production web bundles.',
    coreLoad: 91,
    instruction: 'EXPRESS::POST /api/orders 201',
    skills: [
      { name: 'React.js', primary: true },
      { name: 'Vite', primary: false },
      { name: 'Node.js', primary: false },
      { name: 'Express.js', primary: false },
      { name: 'Tailwind CSS', primary: false }
    ]
  },
  {
    id: '03',
    coreLabel: 'CORE 03',
    pid: '3072',
    status: 'LOCKED-IN',
    shortTag: 'MONGO / OS',
    title: 'Systems & Databases',
    description: 'Low-latency schemas, core CS theory, and scalable API architecture.',
    coreLoad: 89,
    instruction: 'MONGO::aggregate([{$match}])',
    skills: [
      { name: 'MongoDB', primary: true },
      { name: 'Data Structures & Algorithms', primary: false },
      { name: 'OOP', primary: false },
      { name: 'DBMS', primary: false },
      { name: 'Operating Systems', primary: false },
      { name: 'REST API Design', primary: false },
      { name: 'System Architecture', primary: false }
    ]
  },
  {
    id: '04',
    coreLabel: 'CORE 04',
    pid: '4096',
    status: 'DEPLOYED',
    shortTag: 'GIT / VERCEL',
    title: 'DevOps & Tooling',
    description: 'Clean version control, endpoint verification, and cloud CI/CD delivery.',
    coreLoad: 93,
    instruction: 'CI::deploy(edge-bom1) OK',
    skills: [
      { name: 'Git', primary: true },
      { name: 'GitHub', primary: false },
      { name: 'Postman', primary: false },
      { name: 'VS Code', primary: false },
      { name: 'Vercel', primary: false },
      { name: 'API Testing & Integration', primary: false }
    ]
  }
];
