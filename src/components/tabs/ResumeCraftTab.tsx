import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Download,
  Send,
  Zap,
  Target,
  FileText,
  UserCheck,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import { ExperienceLevel, ResumeCraftResponse } from '../../types';

interface ResumeCraftTabProps {
  onOpenCreateTaskModal: () => void;
}

export const ResumeCraftTab: React.FC<ResumeCraftTabProps> = ({ onOpenCreateTaskModal }) => {
  const [level, setLevel] = useState<ExperienceLevel>('FRESHER');
  const [fullName, setFullName] = useState('Alex Rivera');
  const [targetRole, setTargetRole] = useState('Software Engineer (Full Stack)');
  const [skills, setSkills] = useState('React, TypeScript, Node.js, Python, PostgreSQL, Docker, AWS, WebSockets');
  const [rawExperience, setRawExperience] = useState(
    level === 'FRESHER'
      ? 'Built a web application for real-time data tracking using React and Node. Integrated WebSocket connection for live telemetry updates. Worked on a university capstone project for automated task scheduling with Python. Achieved 98% accuracy on test benchmarks.'
      : 'Led a team of 5 engineers to migrate legacy backend monolith to microservices using Node.js and Docker. Improved API throughput by 3.5x and reduced server latency by 45%. Managed PostgreSQL database sharding handling 1.2M daily active requests.'
  );
  const [jobDescription, setJobDescription] = useState(
    'Looking for a passionate Software Engineer skilled in React, TypeScript, Node.js, distributed systems, API optimization, and modern cloud deployment. Candidates should demonstrate strong problem-solving and clean code practices.'
  );

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResumeCraftResponse | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const currentSkillsList = skills.split(',').map((s) => s.trim()).filter(Boolean);
      const res = await fetch('/api/ai/resume-craft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level,
          fullName,
          targetRole,
          currentSkills: currentSkillsList,
          rawExperienceOrProjects: rawExperience,
          jobDescription,
        }),
      });

      if (res.ok) {
        const data: ResumeCraftResponse = await res.json();
        setResult(data);
      } else {
        console.error('Failed to generate resume');
      }
    } catch (err) {
      console.error('Error generating AI resume:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyMarkdown = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.formattedMarkdown);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const downloadMarkdownFile = () => {
    if (!result) return;
    const blob = new Blob([result.formattedMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fullName.replace(/\s+/g, '_')}_Resume.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="resume-craft-tab" className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Powered by Gemini 2.5 AI & IdleMesh Distributed Compute</span>
            </div>
            <h2 className="text-2xl font-black text-slate-100 tracking-tight">
              ResumeCraft AI — Intelligent Resume Builder & ATS Matcher
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Craft recruiter-approved, ATS-optimized resumes tailored specifically for both <strong>Freshers / New Graduates</strong> and <strong>Experienced Professionals</strong>. Transforms plain bullet points into high-impact Google XYZ statements.
            </p>
          </div>

          <button
            onClick={onOpenCreateTaskModal}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
          >
            <Cpu className="w-4 h-4" />
            <span>Bulk Process Resumes on IdleMesh</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Form Inputs & AI Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-5">
          {/* Level Switcher */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Candidate Target Persona
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setLevel('FRESHER');
                  setRawExperience(
                    'Built a web application for real-time data tracking using React and Node. Integrated WebSocket connection for live telemetry updates. Worked on a university capstone project for automated task scheduling with Python. Achieved 98% accuracy on test benchmarks.'
                  );
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-2 cursor-pointer ${
                  level === 'FRESHER'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Fresher / Graduate</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLevel('EXPERIENCED');
                  setRawExperience(
                    'Led a team of 5 engineers to migrate legacy backend monolith to microservices using Node.js and Docker. Improved API throughput by 3.5x and reduced server latency by 45%. Managed PostgreSQL database sharding handling 1.2M daily active requests.'
                  );
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center space-x-2 cursor-pointer ${
                  level === 'EXPERIENCED'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Experienced (1+ yrs)</span>
              </button>
            </div>
          </div>

          {/* Persona guidance tip */}
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
            {level === 'FRESHER' ? (
              <p className="text-cyan-300">
                🎓 <strong>Fresher Mode:</strong> Focuses on academic projects, hackathons, technical skills, coursework, certifications, and high-potential action verbs without requiring years of corporate history.
              </p>
            ) : (
              <p className="text-purple-300">
                💼 <strong>Experienced Mode:</strong> Formats experience with quantifiable metrics (% efficiency, revenue, scale, team leadership, architectural decisions) using Google&apos;s XYZ formula.
              </p>
            )}
          </div>

          {/* Form Fields */}
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Candidate Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Job Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Key Technical & Soft Skills</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Comma separated skills..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {level === 'FRESHER' ? 'Projects & Achievements (Raw Notes)' : 'Work Experience & Highlights (Raw Notes)'}
              </label>
              <textarea
                rows={4}
                value={rawExperience}
                onChange={(e) => setRawExperience(e.target.value)}
                placeholder="Paste unformatted bullet points or project summaries..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Job Description (Optional for ATS Scoring)
              </label>
              <textarea
                rows={3}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste job posting text to extract missing ATS keywords..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-lg shadow-cyan-600/20 transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Crafting & Scoring Resume with Gemini AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Craft ATS-Optimized Resume</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: AI Output & ATS Analytics */}
        <div className="lg:col-span-7 space-y-5">
          {result ? (
            <div className="space-y-5 animate-fade-in">
              {/* ATS Match Gauge & Analysis Header */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-800"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={result.atsScore >= 80 ? 'text-emerald-400' : result.atsScore >= 60 ? 'text-cyan-400' : 'text-amber-400'}
                        strokeDasharray={`${result.atsScore}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute text-base font-black text-slate-100">{result.atsScore}%</span>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        ATS Resume Match Score
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {result.atsScore >= 85 ? 'EXCELLENT MATCH' : 'GOOD MATCH'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100 mt-1">{targetRole}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Tailored for {level === 'FRESHER' ? 'Fresher / Entry-Level' : 'Experienced Professional'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={copyMarkdown}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl border border-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer"
                    title="Copy Markdown"
                  >
                    {copiedMd ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedMd ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={downloadMarkdownFile}
                    className="bg-cyan-600 hover:bg-cyan-500 text-white p-2.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-cyan-600/20 transition cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download .md</span>
                  </button>
                </div>
              </div>

              {/* Keyword & Gap Analysis Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Matched Keywords */}
                <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Matched High-Value ATS Keywords</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {result.matchedKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded text-[11px] font-semibold"
                      >
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Keywords */}
                <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>Recommended Keywords to Add</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {result.missingKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded text-[11px] font-semibold"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actionable Bullets preview */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span>AI-Optimized Google XYZ Bullet Points</span>
                </h4>
                <div className="space-y-2">
                  {result.optimizedBullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl text-xs text-slate-200 flex items-start space-x-2.5"
                    >
                      <span className="font-bold text-cyan-400 shrink-0 mt-0.5">•</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Markdown Preview Container */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-purple-400" />
                    <span>Formatted Resume Output (Markdown Preview)</span>
                  </h4>
                  <span className="text-[10px] text-slate-500">Ready to copy/paste into Word or LaTeX</span>
                </div>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-96">
                  {result.formattedMarkdown}
                </pre>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4">
              <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl border border-cyan-500/20">
                <Sparkles className="w-10 h-10" />
              </div>
              <div className="max-w-md">
                <h3 className="text-base font-bold text-slate-200">Ready to Craft Your Resume</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Fill in your candidate details on the left and click <strong>&ldquo;Craft ATS-Optimized Resume&rdquo;</strong>. Gemini AI will format your experience into high-impact action bullets with ATS keyword scoring.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
