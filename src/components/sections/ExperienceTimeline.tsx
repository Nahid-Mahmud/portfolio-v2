import { experiences } from "@/data/experiences";

interface ExperienceTimelineProps {
  spacingClassName?: string;
}

export default function ExperienceTimeline({ spacingClassName = "space-y-20" }: ExperienceTimelineProps) {
  return (
    <>
      <div className={`relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-4 ${spacingClassName}`}>
        {experiences.map((exp) => (
          <div key={`${exp.company}-${exp.period}`} className="relative pl-8 md:pl-12 group">
            <div
              className={`absolute -left-2.25 top-1.5 h-4 w-4 rounded-full border-4 border-white dark:border-slate-950 ${
                exp.current ? "bg-emerald-500 ring-4 ring-emerald-500/20" : "bg-slate-300 dark:bg-slate-700"
              }`}
            />

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {exp.position}
                </h3>
                <div className="text-lg font-medium text-slate-700 dark:text-slate-300">
                  {exp.company}
                  {exp.location && (
                    <span className="text-sm font-normal text-slate-500 dark:text-slate-400"> · {exp.location}</span>
                  )}
                </div>
              </div>

              <div className="mt-2 sm:mt-0 flex flex-col items-start sm:items-end">
                <span className="text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                  {exp.period}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-500 font-mono">{exp.duration}</span>
              </div>
            </div>

            <div className={exp.technologies.length > 0 ? "mb-6" : undefined}>
              <ul className="space-y-2">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="mr-3 mt-2 h-1.5 w-1.5 min-w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800/50 dark:text-slate-400 border border-slate-200 dark:border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="relative ml-3 md:ml-4 pt-8">
        <div className="absolute -left-1.25 top-8 h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-800" />
        <p className="pl-8 md:pl-12 text-sm text-slate-400 italic">Professional journey began in 2024</p>
      </div>
    </>
  );
}
