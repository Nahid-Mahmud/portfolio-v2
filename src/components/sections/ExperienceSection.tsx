import ExperienceTimeline from "./ExperienceTimeline";

export default function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Experience</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A timeline of my professional career and technical milestones.
          </p>
        </div>

        <ExperienceTimeline spacingClassName="space-y-20" />
      </div>
    </section>
  );
}
