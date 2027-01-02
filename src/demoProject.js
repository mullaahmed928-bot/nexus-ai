export const demoProject = {
  idea:
    "SkillBridge helps university students find internships that match their skills, interests, and career goals. It identifies skill gaps, recommends focused projects, and gives students a clear path to become interview-ready.",
  category: "Artificial Intelligence",
  level: "Intermediate",
  blueprint: {
    demo: true,
    problem:
      "Students often apply to internships without knowing which roles fit their skills or what evidence employers expect. Their learning, projects, and opportunities are scattered across different platforms.",
    solution:
      "Build a student career workspace that maps skills and project evidence to internship requirements, explains missing skills, and turns the gaps into a short, achievable learning plan.",
    targetUsers: [
      "University students preparing for their first internship",
      "Career advisers helping students plan practical next steps",
      "Early-career recruiters looking for relevant project evidence"
    ],
    technologyStack: {
      frontend: ["React", "Vite", "Accessible responsive UI"],
      backend: ["AWS Lambda", "Node.js 24", "Amazon API Gateway"],
      database: ["Amazon DynamoDB"],
      ai: ["Amazon Bedrock Converse API", "Amazon Nova Micro"],
      infrastructure: ["AWS SAM", "AWS Amplify Hosting"]
    },
    cloudArchitecture: [
      "AWS Amplify Hosting serves the responsive student workspace from the GitHub main branch.",
      "Amazon API Gateway exposes a throttled HTTPS endpoint for project analysis.",
      "AWS Lambda validates requests and calls Amazon Bedrock; model credentials stay on the server.",
      "Amazon DynamoDB can store profiles and saved plans after authentication and privacy rules are added.",
      "Amazon CloudWatch captures request errors and latency for operational review."
    ],
    developmentStrategy: [
      "Start with a clear skill profile, internship goal, and a small set of example roles.",
      "Return explainable skill matches and a short gap list before adding generative AI.",
      "Use Bedrock to turn the selected role and gaps into a tailored learning plan.",
      "Add sign-in, consent, and protected DynamoDB storage before handling real student profiles.",
      "Measure whether students complete recommendations and improve their application readiness."
    ],
    risks: [
      "Biased or incomplete recommendations: show why a match was made, let students correct their profile, and avoid ranking students as people.",
      "Sensitive student data exposure: collect only necessary information, require authentication for saved profiles, and define retention rules.",
      "AI may invent requirements: ground suggestions in the role description and label generated guidance for review.",
      "Uncontrolled AI spend: authenticate production requests, cap input size, throttle the API, and monitor Bedrock usage and AWS Budgets."
    ],
    mvpFeatures: [
      "Create a skill profile from a short guided form.",
      "Paste an internship description and see explainable skill matches.",
      "Generate a two-week project-based skill-gap plan.",
      "Save and revisit a plan in the same browser.",
      "Show a clear privacy notice and let the student edit or remove saved information."
    ]
  }
};
