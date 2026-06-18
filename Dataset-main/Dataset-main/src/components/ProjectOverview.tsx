import { Info, Users, Target, BookOpen } from 'lucide-react';

export function ProjectOverview() {
  const teamMembers = [
    { name: 'Olen', role: 'Team Leader', responsibilities: 'Project management, GitHub workflow, ML modeling' },
    { name: 'Kenesary', role: 'Team Member', responsibilities: 'Evaluation metrics, final report, feature importance' },
    { name: 'Ayan', role: 'Team Member', responsibilities: 'Data ingestion, cleaning, EDA' },
  ];

  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <Info className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Project Overview</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-accent-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-secondary-900">Educational Practice 2025-2026</h3>
              <p className="text-sm text-secondary-600">Astana IT University | Machine Learning Track</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-accent-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-secondary-900">Objective</h3>
              <p className="text-sm text-secondary-600">
                Develop a regression model for predicting house prices based on property features,
                identifying key market pricing factors and minimizing prediction errors.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-primary-600" />
            <h3 className="font-semibold text-secondary-900">Team BDA-2501</h3>
          </div>
          <div className="space-y-2">
            {teamMembers.map((member) => (
              <div key={member.name} className="p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-secondary-900">{member.name}</span>
                  <span className="stat-badge bg-primary-100 text-primary-700">{member.role}</span>
                </div>
                <p className="text-xs text-secondary-600 mt-1">{member.responsibilities}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
