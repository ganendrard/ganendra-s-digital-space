import { Code, Brain, MessageSquare, Languages, Wrench } from "lucide-react";

const hardSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React JS",
  "TypeScript",
  "Python",
  "Data Processing",
  "Data Visualization",
  "Web Development",
];

const softSkills = [
  "Problem Solving",
  "Adaptability",
  "Analytical Thinking",
  "Leadership",
];

const tools = [
  "Microsoft Office (Word, Excel)",
  "VS Code",
  "Figma / Figcraft",
  "Canva",
  "Google Colab",
];

const languages = [
  { name: "Indonesia", level: "Native" },
  { name: "English", level: "Pasif" },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-center mb-4">Keahlian</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-foreground to-transparent mx-auto mb-8 sm:mb-12" />

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
            {/* Hard Skills */}
            <div className="glass-card p-5 sm:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-1.5 sm:p-2 rounded-lg bg-secondary">
                  <Code size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold">Hard Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {hardSkills.map((skill) => (
                  <span key={skill} className="skill-badge text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="glass-card p-5 sm:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-1.5 sm:p-2 rounded-lg bg-secondary">
                  <Brain size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold">Soft Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {softSkills.map((skill) => (
                  <span key={skill} className="skill-badge text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="glass-card p-5 sm:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-1.5 sm:p-2 rounded-lg bg-secondary">
                  <Wrench size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold">Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {tools.map((tool) => (
                  <span key={tool} className="skill-badge text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="glass-card p-5 sm:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-1.5 sm:p-2 rounded-lg bg-secondary">
                  <Languages size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-semibold">Bahasa</h3>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between gap-4 rounded-lg border border-border/50 bg-secondary/50 px-4 py-3">
                    <span className="text-sm font-medium">{lang.name}</span>
                    <span className="text-sm text-muted-foreground">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
