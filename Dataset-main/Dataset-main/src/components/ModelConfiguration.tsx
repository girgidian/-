import { Settings, Cog, GitBranch, Layers, Scale } from 'lucide-react';
import { MODEL_CONFIG } from '../types';

export function ModelConfiguration() {
  return (
    <section className="card">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-5 h-5 text-primary-600" />
        <h2 className="section-title mb-0">Model Configuration</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg border border-primary-200">
            <div className="flex items-center gap-2 mb-3">
              <Cog className="w-4 h-4 text-primary-600" />
              <span className="font-medium text-primary-900">Algorithm</span>
            </div>
            <div className="text-lg font-bold text-primary-700">{MODEL_CONFIG.algorithm}</div>
          </div>

          <div className="p-4 bg-secondary-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-4 h-4 text-accent-600" />
              <span className="font-medium text-secondary-900">Feature Scaling</span>
            </div>
            <div className="text-sm text-secondary-700">{MODEL_CONFIG.scaling}</div>
            <p className="text-xs text-secondary-500 mt-2">
              Normalizes features: z = (x - mean) / std
            </p>
          </div>
        </div>

        <div className="p-4 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-accent-600" />
            <span className="font-medium text-secondary-900">Core Parameters</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-secondary-600">n_estimators</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.n_estimators}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">learning_rate</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.learning_rate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">max_depth</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.max_depth}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">min_samples_split</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.min_samples_split}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">min_samples_leaf</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.min_samples_leaf}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">random_state</span>
              <span className="font-mono text-secondary-900">{MODEL_CONFIG.parameters.random_state}</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <GitBranch className="w-4 h-4 text-accent-600" />
            <span className="font-medium text-secondary-900">Train/Test Split</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm text-secondary-600 mb-1">Training Set</div>
                <div className="progress-bar">
                  <div className="progress-fill bg-accent-500" style={{ width: '80%' }} />
                </div>
              </div>
              <span className="ml-3 font-mono text-accent-700">80%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm text-secondary-600 mb-1">Test Set</div>
                <div className="progress-bar">
                  <div className="progress-fill bg-primary-500" style={{ width: '20%' }} />
                </div>
              </div>
              <span className="ml-3 font-mono text-primary-700">20%</span>
            </div>
            <div className="pt-2 border-t border-secondary-200 text-xs text-secondary-500">
              random_state: {MODEL_CONFIG.trainTestSplit.randomState}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
