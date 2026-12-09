export const projectsSection = {
  label: '03 — PROJECTS',
  heading: "Things I've been building.",
  subtitle:
    'Selected academic and prototype projects focused on AI-assisted tools, monitoring, and data-driven systems.',
};

/**
 * Edit project details and replace placeholder GitHub / demo URLs here.
 */
export const projects = [
  {
    id: 'speaksense',
    number: '01',
    name: 'SpeakSense',
    shortDescription:
      'An AI-powered communication coaching platform that helps students practice speaking, receive feedback, and track their improvement.',
    technologies: ['React', 'Next.js', 'FastAPI', 'Python', 'PostgreSQL', 'AI'],
    visualType: 'waveform',
    githubUrl: 'https://github.com/your-github-username/speaksense',
    demoUrl: 'https://speaksense-demo.example.com',
    details: {
      problemStatement:
        'Students preparing for interviews and presentations often lack structured, repeatable ways to evaluate their speaking clarity, pacing, and delivery on their own.',
      solution:
        'SpeakSense provides a guided practice environment where users record responses, receive structured AI-generated feedback on their communication, and review progress across sessions.',
      keyFeatures: [
        'Guided speaking practice sessions tailored for student preparation',
        'Automated feedback generation covering clarity, pacing, and structure',
        'Session history tracking stored in PostgreSQL to monitor progress over time',
        'Clean, distraction-free web interface built with React and Next.js',
      ],
      myContribution:
        'Designed the platform workflow, integrated the React/Next.js frontend with FastAPI services in Python, and modeled PostgreSQL storage for tracking user practice sessions and feedback.',
    },
  },
  {
    id: 'project-sentinel',
    number: '02',
    name: 'Project Sentinel',
    shortDescription:
      'An AI-assisted system monitoring prototype designed to detect system anomalies, classify failures, and recommend or perform safe recovery actions.',
    technologies: ['React', 'Python', 'Generative AI', 'System Monitoring'],
    visualType: 'telemetry',
    githubUrl: 'https://github.com/your-github-username/project-sentinel',
    demoUrl: 'https://project-sentinel-demo.example.com',
    details: {
      problemStatement:
        'Manual log inspection and threshold-only alerts make it difficult to quickly distinguish failure modes and decide on safe remediation steps during system anomalies.',
      solution:
        'Project Sentinel pairs real-time system telemetry monitoring with AI-assisted failure classification and structured recovery recommendations in a unified dashboard.',
      keyFeatures: [
        'Continuous monitoring view for system metrics and anomaly indicators',
        'Failure classification logic to categorize observed operational issues',
        'Generative AI-assisted explanations and safe recovery action suggestions',
        'Interactive monitoring dashboard built with React and Python backend logic',
      ],
      myContribution:
        'Built the anomaly monitoring prototype workflow, structured the Python classification and recovery recommendation pipeline, and developed the React status dashboard.',
    },
  },
  {
    id: 'smartwastegrid',
    number: '03',
    name: 'SmartWasteGrid',
    shortDescription:
      'An intelligent waste management concept combining computer vision and optimization techniques to improve waste classification and processing.',
    technologies: ['Python', 'Computer Vision', 'YOLO', 'Optimization'],
    visualType: 'grid',
    githubUrl: 'https://github.com/your-github-username/smartwastegrid',
    demoUrl: '',
    details: {
      problemStatement:
        'Inefficient sorting and unoptimized collection routing reduce recycling effectiveness and increase operational friction in waste processing workflows.',
      solution:
        'SmartWasteGrid combines YOLO-based object detection for automated waste classification with optimization logic to support smarter sorting and processing decisions.',
      keyFeatures: [
        'Computer vision pipeline using YOLO for identifying and categorizing waste items',
        'Optimization modeling to support collection and processing allocation',
        'Modular Python architecture separating detection from routing logic',
        'Data-centric design suited for analytical evaluation and monitoring',
      ],
      myContribution:
        'Researched and implemented the Python computer vision classification concept using YOLO alongside optimization strategies for downstream waste processing.',
    },
  },
];
