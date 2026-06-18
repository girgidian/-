import {
  Header,
  ProjectOverview,
  DatasetInfo,
  ModelConfiguration,
  PredictionForm,
  ModelMetrics,
  FeatureImportanceChart,
  EDAVisualization,
  PredictionHistory,
} from './components';

function App() {
  return (
    <div className="min-h-screen bg-secondary-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <ProjectOverview />

          <div className="grid lg:grid-cols-2 gap-8">
            <DatasetInfo />
            <ModelConfiguration />
          </div>

          <PredictionForm />
          <ModelMetrics />

          <div className="grid lg:grid-cols-2 gap-8">
            <FeatureImportanceChart />
            <EDAVisualization />
          </div>

          <PredictionHistory />
        </div>
      </main>

      <footer className="bg-white border-t border-secondary-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-secondary-500">
              House Price Prediction | Machine Learning Dashboard
            </div>
            <div className="text-sm text-secondary-500">
              Educational Practice 2025-2026 | BDA-2501 | Astana IT University
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
