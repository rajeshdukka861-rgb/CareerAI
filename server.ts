import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

// Helpers to call Gemini
async function callGemini(contents: any, responseSchema?: any, systemInstruction?: string) {
  if (!ai) {
    throw new Error("GEMINI_API_KEY is not configured in secrets. Please add it in Settings > Secrets.");
  }
  const config: any = {};
  if (responseSchema) {
    config.responseMimeType = "application/json";
    config.responseSchema = responseSchema;
  }
  if (systemInstruction) {
    config.systemInstruction = systemInstruction;
  }
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents,
    config
  });
  return response.text;
}

// 1. Resume Analyzer Endpoint
app.post('/api/analyze-resume', async (req, res) => {
  try {
    const { pdfBase64, textContent } = req.body;
    let contents: any[] = [];

    if (pdfBase64) {
      // Remove data URI prefix if present
      const cleanBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/, '');
      contents.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: cleanBase64
        }
      });
      contents.push("Analyze this resume. Extract core information and analyze its ATS compatibility, strengths, weaknesses, and improvement suggestions.");
    } else if (textContent) {
      contents.push(`Analyze this resume text:\n\n${textContent}\n\nExtract core information and analyze its ATS compatibility, strengths, weaknesses, and improvement suggestions.`);
    } else {
      return res.status(400).json({ error: "Missing resume PDF base64 or text content." });
    }

    const schema = {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        contact: {
          type: Type.OBJECT,
          properties: {
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            linkedin: { type: Type.STRING }
          }
        },
        education: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              degree: { type: Type.STRING },
              institution: { type: Type.STRING },
              year: { type: Type.STRING }
            }
          }
        },
        skills: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        projects: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              technologies: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            }
          }
        },
        experience: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              role: { type: Type.STRING },
              company: { type: Type.STRING },
              duration: { type: Type.STRING },
              description: { type: Type.STRING }
            }
          }
        },
        certifications: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        resumeScore: { type: Type.INTEGER, description: "A score from 0 to 100 assessing layout, completeness, and value." },
        atsScore: { type: Type.INTEGER, description: "ATS system compatibility score from 0 to 100 based on keyword matches and layout format." },
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of strong features of this resume."
        },
        weaknesses: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of critical weaknesses or items missing from the resume."
        },
        improvements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Actionable concrete advice to improve the resume score."
        }
      },
      required: ["name", "skills", "resumeScore", "atsScore", "strengths", "weaknesses", "improvements"]
    };

    const result = await callGemini(contents, schema, "You are an elite recruiter and ATS (Applicant Tracking System) specialist. Extract details meticulously and provide brutal but constructive scoring and analysis.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/analyze-resume:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 2. Job Recommendation Engine Endpoint
app.post('/api/recommend-jobs', async (req, res) => {
  try {
    const { role, location, experienceLevel, currentSkills } = req.body;
    const prompt = `Recommend specific job roles and actual realistic job descriptions for:
- Target Role: ${role || 'Software Engineer'}
- Location: ${location || 'Remote'}
- Experience Level: ${experienceLevel || 'Entry'}
- Current Candidate Skills: ${(currentSkills || []).join(', ')}

For each recommended job, calculate a precise match percentage (0-100%) against the current candidate skills, specify the required skills, highlight which current skills matched, provide a robust description, and a single letter logo code (e.g. 'G' for Google, 'M' for Meta, etc.).`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        recommendedJobs: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              role: { type: Type.STRING },
              company: { type: Type.STRING },
              location: { type: Type.STRING },
              matchPercentage: { type: Type.INTEGER },
              requiredSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              matchedSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              description: { type: Type.STRING },
              logoLetter: { type: Type.STRING }
            },
            required: ["role", "company", "location", "matchPercentage", "requiredSkills", "matchedSkills", "description", "logoLetter"]
          }
        }
      },
      required: ["recommendedJobs"]
    };

    const result = await callGemini(prompt, schema, "You are a personalized job matching algorithm. Generate 3 highly customized job openings corresponding to the candidate's target preferences with realistic company details.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/recommend-jobs:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 3. Resume vs Job Description Matcher Endpoint
app.post('/api/match-job', async (req, res) => {
  try {
    const { resumeSkills, resumeExperience, jobDescription } = req.body;
    const prompt = `Perform an advanced resume vs job description comparison.
Candidate's profile:
- Skills: ${(resumeSkills || []).join(', ')}
- Experience/Background summaries: ${JSON.stringify(resumeExperience || [])}

Target Job Description:
${jobDescription}

Evaluate the exact match score (0-100%), which skills match, which critical skills are missing, provide concrete comparison points regarding experience level, tech stack, and responsibilities, and provide specific recommendations to bridge the gap.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        matchScore: { type: Type.INTEGER },
        matchedSkills: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        missingSkills: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        comparisonPoints: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              aspect: { type: Type.STRING, description: "e.g. Experience level, Tech stack, Core duties" },
              status: { type: Type.STRING, description: "Must be: 'match', 'partial', or 'gap'" },
              details: { type: Type.STRING }
            },
            required: ["aspect", "status", "details"]
          }
        },
        recommendations: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["matchScore", "matchedSkills", "missingSkills", "comparisonPoints", "recommendations"]
    };

    const result = await callGemini(prompt, schema, "You are an expert technical hiring manager. Critically cross-examine the candidate's resume against the job description and report objective findings.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/match-job:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 4. AI Skill Gap Analyzer Endpoint
app.post('/api/skill-gap', async (req, res) => {
  try {
    const { goalRole, currentSkills } = req.body;
    const prompt = `Create a custom, highly actionable 3-month skill learning roadmap for:
- Target Career Goal: ${goalRole || 'Data Scientist'}
- Current Skill Profile: ${(currentSkills || []).join(', ')}

Identify the major missing skill areas and break them down into 3 months. Specify the exact focus, brief details, and concrete milestones for each month. Also recommend 3 highly practical free resources (courses, documentation, or textbooks) to learn these topics.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        goalRole: { type: Type.STRING },
        roadmap: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              phase: { type: Type.STRING, description: "e.g. Month 1: Advanced Python & SQL" },
              focus: { type: Type.STRING, description: "Brief focus objective" },
              details: { type: Type.STRING, description: "In-depth description of topics to learn" },
              milestones: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Actionable projects or goals to build"
              }
            },
            required: ["phase", "focus", "details", "milestones"]
          }
        },
        learningResources: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              topic: { type: Type.STRING },
              type: { type: Type.STRING, description: "Must be: 'Course', 'Book', or 'Documentation'" },
              name: { type: Type.STRING },
              link: { type: Type.STRING }
            },
            required: ["topic", "type", "name", "link"]
          }
        }
      },
      required: ["goalRole", "roadmap", "learningResources"]
    };

    const result = await callGemini(prompt, schema, "You are an expert technical mentor. Design realistic, self-paced roadmaps focusing on production-grade libraries, frameworks, and deployment practices.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/skill-gap:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 5. AI Interview Preparation Endpoint
app.post('/api/interview-questions', async (req, res) => {
  try {
    const { resumeProfile } = req.body;
    const prompt = `Based on the following resume profile, generate 5 challenging, hyper-personalized interview questions (mixture of Technical, HR, and Coding).
Candidate Profile:
${JSON.stringify(resumeProfile)}

For each question, specify the category, provide the question, point to the specific context in their resume (e.g., "Based on project: Face Recognition System"), and draft an ideal benchmark sample answer.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        questions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, description: "Must be: 'Technical', 'HR', or 'Coding'" },
              question: { type: Type.STRING },
              context: { type: Type.STRING },
              sampleAnswer: { type: Type.STRING }
            },
            required: ["id", "type", "question", "context", "sampleAnswer"]
          }
        }
      },
      required: ["questions"]
    };

    const result = await callGemini(prompt, schema, "You are a tech lead from a FAANG company conducting an active interview. Generate specific questions that drill deep into the user's projects and experience bullet points.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/interview-questions:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// Grade Interview Answer Endpoint
app.post('/api/grade-answer', async (req, res) => {
  try {
    const { question, sampleAnswer, userAnswer } = req.body;
    const prompt = `Grade the candidate's response to the interview question:
Question: ${question}
Ideal Benchmark Answer: ${sampleAnswer}
Candidate's Answer: ${userAnswer}

Provide a score from 1 to 10, list positive strengths in their answer, key technical/HR gaps, and an improved refined version combining the best elements of their response and the benchmark answer.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.INTEGER },
        strengths: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        gaps: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        improvedAnswer: { type: Type.STRING }
      },
      required: ["score", "strengths", "gaps", "improvedAnswer"]
    };

    const result = await callGemini(prompt, schema, "You are a strict but fair technical interviewer grading a verbal response. Be constructive, professional, and precise.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/grade-answer:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 6. AI Resume Builder / Enhancer Endpoint
app.post('/api/enhance-resume-bullets', async (req, res) => {
  try {
    const { title, description } = req.body;
    const prompt = `Enhance the following project or work experience bullet points to be action-oriented, high-impact, and ATS-optimized. Use strong action verbs and inject metrics or results where plausible.
Input Title: ${title}
Input Description/Bullets:
${description}

Generate 3-4 professional, fully expanded ATS-optimized bullet points that the candidate can copy-paste directly.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        enhancedBullets: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["enhancedBullets"]
    };

    const result = await callGemini(prompt, schema, "You are a premier resume writer who transforms weak, passive task descriptions into rich, accomplishment-focused statements.");
    res.json(JSON.parse(result || '{}'));
  } catch (error: any) {
    console.error("Error in /api/enhance-resume-bullets:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// 7. Career Chatbot Endpoint
app.post('/api/chatbot', async (req, res) => {
  try {
    const { message, history, resumeProfile } = req.body;
    const chatHistoryContext = (history || []).map((h: any) => `${h.sender === 'user' ? 'Candidate' : 'AI Copilot'}: ${h.text}`).join('\n');
    const prompt = `Context: Candidate Profile:
${JSON.stringify(resumeProfile || {})}

Previous Chat History:
${chatHistoryContext}

Candidate's message: "${message}"

Respond directly to the candidate's query. Provide expert-level, actionable career coaching, technology stack recommendations, or resume strategy. Keep it concise, helpful, and highly contextual to their active profile. Support markdown in your formatting (bolding, lists, code blocks).`;

    const result = await callGemini(prompt, undefined, "You are CareerAI Copilot, a brilliant, empathetic, and tactical technical career strategist. Speak with clarity, professional warmth, and supreme strategic insight.");
    res.json({ text: result });
  } catch (error: any) {
    console.error("Error in /api/chatbot:", error);
    res.status(500).json({ error: error.message || "Internal server error." });
  }
});

// Serve frontend
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist/index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
