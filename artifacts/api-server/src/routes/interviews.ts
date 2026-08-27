import { Router, type IRouter, type Response } from "express";
import {
  CreateInterviewBody,
  FeedbackReport,
  GetDashboardSummaryResponse,
  GetInterviewFeedbackParams,
  GetInterviewFeedbackResponse,
  GetInterviewResponse,
  GetProfileResponse,
  ListInterviewsQueryParams,
  UpdateProfileBody,
  SubmitInterviewAnswerBody,
} from "@workspace/api-zod";
import type {
  FeedbackReport as FeedbackReportType,
  Interview as InterviewType,
  Profile as ProfileType,
} from "@workspace/api-zod";

type ProfileRecord = ProfileType;
type InterviewRecord = InterviewType;
type FeedbackRecord = FeedbackReportType;

const router: IRouter = Router();

const profile: ProfileRecord = {
  id: "demo-user",
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  targetRole: "Software Developer",
  experienceLevel: "student",
  avatarUrl: null,
};

const roleQuestions: Record<string, string[]> = {
  "Software Developer": [
    "Tell me about a project you are proud of and the impact it had.",
    "How do you approach debugging a problem you have never seen before?",
    "Explain a technical concept you recently learned to a non-technical teammate.",
    "Describe a time you had to make a trade-off in a project.",
    "How do you keep the quality of your code high while working quickly?",
    "What would you improve about a product you use every day?",
  ],
  "Java Developer": [
    "How would you explain the difference between an interface and an abstract class in Java?",
    "Walk me through how you would investigate a slow Java service.",
    "When would you choose composition over inheritance?",
    "Tell me about a time you improved a backend system.",
    "How do you make a Java API resilient in production?",
    "What Java feature has made your code easier to maintain?",
  ],
  "Python Developer": [
    "Tell me about a Python project where you made a meaningful design choice.",
    "How would you profile and optimize a slow Python script?",
    "When would you use a generator instead of a list?",
    "Describe how you would design a reliable Python API.",
    "How do you structure tests for a Python codebase?",
    "What makes Python code readable and maintainable to you?",
  ],
  "Data Analyst": [
    "Tell me about a time data changed your recommendation.",
    "How do you validate a dataset before trusting an analysis?",
    "How would you explain a surprising trend to a stakeholder?",
    "Describe a dashboard or report you would build for a product team.",
    "What is the difference between correlation and causation?",
    "How do you prioritize analysis requests when everything feels urgent?",
  ],
  "AI/ML Engineer": [
    "Describe an ML project from problem definition through evaluation.",
    "How would you diagnose a model that performs well offline but poorly in production?",
    "What is data leakage and how do you prevent it?",
    "Tell me about a time you communicated model limitations.",
    "How would you choose a baseline for a new machine learning problem?",
    "What parts of an ML system deserve the most monitoring?",
  ],
  "Web Developer": [
    "Walk me through a web experience you built from idea to launch.",
    "How do you make a web interface accessible?",
    "How would you improve the performance of a page that feels slow?",
    "Tell me about a tricky browser or responsive design issue you solved.",
    "How do you decide what belongs in client-side versus server-side code?",
    "What makes an interface feel intuitive to you?",
  ],
  "UI/UX Designer": [
    "Walk me through your process for turning a user problem into a design.",
    "How do you use research when stakeholders have strong opinions?",
    "Tell me about a design decision you changed after testing.",
    "How do you balance visual polish with usability?",
    "How do you communicate design rationale to engineers?",
    "What product experience would you improve and why?",
  ],
};

const baseQuestions = [
  "Tell me about yourself and what you are looking for next.",
  "What is a challenge you have overcome recently?",
  "Tell me about a time you worked with someone who saw things differently.",
  "What does doing excellent work mean to you?",
  "What is one skill you are actively improving?",
  "Why does this role interest you?",
];

const interviews = new Map<string, InterviewRecord>();
const feedback = new Map<string, FeedbackRecord>();
let nextInterviewId = 1004;

function questionCategory(interviewType: string, index: number): string {
  if (interviewType === "technical") return index % 2 ? "Problem solving" : "Technical knowledge";
  if (interviewType === "behavioral") return "Behavioral";
  if (interviewType === "hr") return index % 2 ? "Motivation" : "Communication";
  return index % 2 ? "Behavioral" : "Technical knowledge";
}

function makeQuestions(role: string, interviewType: string, count: number) {
  const pool = [...(roleQuestions[role] ?? []), ...baseQuestions];
  return Array.from({ length: count }, (_, index) => ({
    id: `question-${index + 1}`,
    prompt: pool[index % pool.length],
    category: questionCategory(interviewType, index),
    answer: null,
    state: index === 0 ? "current" : "pending",
  })) as InterviewRecord["questions"];
}

function createSeedInterview(
  id: string,
  createdAt: string,
  score: number,
  role: string,
  mode: "text" | "voice",
): InterviewRecord {
  const questions = makeQuestions(role, "mixed", 5);
  questions.forEach((question, index) => {
    question.answer = [
      "I enjoy breaking ambiguous problems into small experiments and sharing what I learn with the team.",
      "I start by reproducing the issue, then narrow the search with logs, tests, and one change at a time.",
      "A recent project taught me how much clear communication matters when priorities shift.",
      "I would measure success against the user problem first, then choose the simplest reliable implementation.",
      "I ask for feedback early so the final result is useful, not just technically complete.",
    ][index];
    question.state = "answered";
  });
  return {
  id,
    targetRole: role,
    companyType: "Product company",
    experienceLevel: "student",
    interviewType: "mixed",
    difficulty: "medium",
    questionCount: questions.length,
    mode,
    status: "completed",
    currentQuestionIndex: questions.length,
    score,
    createdAt: new Date(createdAt),
    completedAt: new Date(createdAt),
    questions,
  };
}

interviews.set("int-1001", createSeedInterview("int-1001", "2026-08-21T09:15:00.000Z", 78, "Software Developer", "text"));
interviews.set("int-1002", createSeedInterview("int-1002", "2026-08-22T14:30:00.000Z", 84, "Software Developer", "voice"));
interviews.set("int-1003", createSeedInterview("int-1003", "2026-08-24T11:00:00.000Z", 88, "Web Developer", "text"));

const inProgress = {
  id: "int-demo",
  targetRole: "Software Developer",
  companyType: "Product company",
  experienceLevel: "student" as const,
  interviewType: "mixed" as const,
  difficulty: "medium" as const,
  questionCount: 5,
  mode: "text" as const,
  status: "in_progress" as const,
  currentQuestionIndex: 1,
  score: null,
  createdAt: new Date("2026-08-25T07:45:00.000Z"),
  completedAt: null,
  questions: makeQuestions("Software Developer", "mixed", 5),
};
inProgress.questions[0].answer = "I like building products that make complicated tasks feel simple.";
inProgress.questions[0].state = "answered";
inProgress.questions[1].state = "current";
interviews.set(inProgress.id, inProgress);

function sendParsed<T>(res: Response, schema: { parse: (data: unknown) => T }, data: unknown) {
  res.json(schema.parse(data));
}

function buildFeedback(interview: InterviewRecord): FeedbackRecord {
  const answered = interview.questions.filter((question) => question.answer && question.answer.trim());
  const completion = Math.round((answered.length / interview.questions.length) * 100);
  const averageLength = answered.length
    ? Math.round(answered.reduce((total, question) => total + (question.answer?.length ?? 0), 0) / answered.length)
    : 0;
  const quality = Math.min(96, Math.max(42, 52 + Math.round(averageLength / 12) + answered.length * 3));
  const overallScore = Math.round((quality * 0.7 + completion * 0.3) / 1);
  const readiness = overallScore >= 90 ? "interview_ready" : overallScore >= 75 ? "good_progress" : overallScore >= 60 ? "developing" : "needs_improvement";

  return {
    interviewId: interview.id,
    overallScore,
    readiness,
    summary: overallScore >= 75
      ? "You communicate with a clear point of view and a thoughtful, practical approach. With a little more structure in your examples, you will sound even more confident under pressure."
      : "You have a promising foundation. Focus on giving specific examples and making your thinking easier to follow from the first sentence.",
    categoryScores: [
      { label: "Communication", score: Math.min(94, quality + 3) },
      { label: "Technical knowledge", score: interview.interviewType === "hr" ? Math.min(90, quality) : Math.max(48, quality - 2) },
      { label: "Confidence", score: Math.min(92, quality + 1) },
      { label: "Problem solving", score: Math.max(45, quality - 4) },
      { label: "Answer quality", score: quality },
      { label: "Relevance", score: Math.min(95, quality + 4) },
    ],
    strengths: [
      "You get to the point quickly without losing your personal voice.",
      "Your answers show a genuine learning mindset.",
      "You connect your decisions back to the people using the product.",
    ],
    weakAreas: [
      "Use a clearer situation, action, and result structure for examples.",
      "Add one concrete outcome or metric when describing project work.",
      "Pause briefly before answering complex questions so your thinking feels deliberate.",
    ],
    topics: interview.interviewType === "technical"
      ? ["Data structures and algorithms", "System design fundamentals", "Testing and observability"]
      : ["STAR storytelling", "Project impact statements", "Explaining trade-offs"],
    questionFeedback: interview.questions.map((question, index) => ({
      question: question.prompt,
      answer: question.answer ?? "Skipped",
      score: question.answer ? Math.min(95, Math.max(44, quality + (index % 3) * 3 - 3)) : 0,
      whatWentWell: question.answer
        ? "You offered a relevant perspective and kept the answer grounded in your experience."
        : "You kept moving through the interview instead of getting stuck.",
      improve: question.answer
        ? "Make the result more tangible and name the action you personally took."
        : "Try a short, honest response even when you are unsure; explain how you would find the answer.",
      betterAnswer: question.answer
        ? `${question.answer} I would close by sharing the outcome, what I learned, and how I would apply that lesson in this role.`
        : "I would be transparent about what I know, talk through my first step, and explain how I would validate the solution.",
    })),
  };
}

router.get("/profile", (_req, res) => {
  sendParsed(res, GetProfileResponse, profile);
});

router.patch("/profile", (req, res) => {
  const parsed = UpdateProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid profile update" });
    return;
  }
  Object.assign(profile, parsed.data);
  sendParsed(res, GetProfileResponse, profile);
});

router.get("/dashboard/summary", (_req, res) => {
  const completed = Array.from(interviews.values()).filter((interview) => interview.status === "completed");
  const scores = completed.map((interview) => interview.score ?? 0);
  const averageScore = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0;
  const summary = {
    averageScore,
    totalInterviews: completed.length,
    strongestSkill: "Communication",
    weakestSkill: "Problem solving",
    trend: completed
      .slice()
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
      .map((interview, index) => ({ label: `Attempt ${index + 1}`, score: interview.score ?? 0 })),
    recommendedAreas: ["Use measurable outcomes", "Practice system design", "Answer with STAR"],
  };
  sendParsed(res, GetDashboardSummaryResponse, summary);
});

router.get("/interviews", (req, res) => {
  const parsed = ListInterviewsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid interview filter" });
    return;
  }
  const list = Array.from(interviews.values())
    .filter((interview) => !parsed.data.status || interview.status === parsed.data.status)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  res.json(list);
});

router.post("/interviews", (req, res) => {
  const parsed = CreateInterviewBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid interview setup" });
    return;
  }
  const data = parsed.data;
  const id = `int-${nextInterviewId++}`;
  const interview: InterviewRecord = {
    id,
    ...data,
    status: "in_progress",
    currentQuestionIndex: 0,
    score: null,
    createdAt: new Date(),
    completedAt: null,
    questions: makeQuestions(data.targetRole, data.interviewType, data.questionCount),
  };
  interviews.set(id, interview);
  res.status(201).json(interview);
});

router.post("/interviews/:id/complete", (req, res) => {
  const interview = interviews.get(req.params.id);
  if (!interview) {
    res.status(404).json({ error: "Interview not found" });
    return;
  }
  const report = buildFeedback(interview);
  interview.status = "completed";
  interview.score = report.overallScore;
  interview.completedAt = new Date();
  interview.currentQuestionIndex = interview.questions.length;
  feedback.set(interview.id, report);
  res.json(GetInterviewResponse.parse(interview));
});

router.get("/interviews/:id", (req, res) => {
  const interview = interviews.get(req.params.id);
  if (!interview) {
    res.status(404).json({ error: "Interview not found" });
    return;
  }
  sendParsed(res, GetInterviewResponse, interview);
});

router.post("/interviews/:id", (req, res) => {
  const interview = interviews.get(req.params.id);
  if (!interview) {
    res.status(404).json({ error: "Interview not found" });
    return;
  }
  const parsed = SubmitInterviewAnswerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid answer" });
    return;
  }
  const questionIndex = interview.questions.findIndex((question) => question.id === parsed.data.questionId);
  if (questionIndex < 0) {
    res.status(400).json({ error: "Question not found" });
    return;
  }
  interview.questions[questionIndex].answer = parsed.data.answer;
  interview.questions[questionIndex].state = parsed.data.answer.trim() ? "answered" : "skipped";
  const nextIndex = questionIndex + 1;
  interview.currentQuestionIndex = Math.min(nextIndex, interview.questions.length);
  interview.questions.forEach((question, index) => {
    if (index === nextIndex && question.state === "pending") question.state = "current";
  });
  sendParsed(res, GetInterviewResponse, interview);
});

router.get("/feedback/:id", (req, res) => {
  const parsed = GetInterviewFeedbackParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid interview id" });
    return;
  }
  const interview = interviews.get(parsed.data.id);
  if (!interview) {
    res.status(404).json({ error: "Interview not found" });
    return;
  }
  const report = feedback.get(interview.id) ?? buildFeedback(interview);
  feedback.set(interview.id, report);
  sendParsed(res, GetInterviewFeedbackResponse, report);
});

export default router;