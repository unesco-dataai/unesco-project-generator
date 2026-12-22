import React, { useState } from 'react';
import StandardProjectGenerator from './StandardProjectGenerator';
import OpenLearningGenerator from './OpenLearningGenerator';

// Each project type maps to its own self-contained generator component.
// The two generators keep separate form state, so switching type starts a fresh form.
const PROJECT_TYPES = {
  standard: { label: 'Standard project', Component: StandardProjectGenerator },
  openLearning: { label: 'Open Learning project', Component: OpenLearningGenerator }
};

function App() {
  const [projectType, setProjectType] = useState('standard');
  const { Component } = PROJECT_TYPES[projectType];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Project type selector - hidden when printing / saving as PDF */}
      <div className="bg-blue-800 text-white no-print">
        <div className="max-w-3xl mx-auto px-8 py-3 flex items-center justify-center gap-3">
          <label htmlFor="project-type" className="text-sm font-medium text-blue-100">
            Project type:
          </label>
          <select
            id="project-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="p-2 rounded border border-blue-400 bg-white text-gray-800 text-sm focus:ring-2 focus:ring-blue-300 focus:border-blue-300"
          >
            {Object.entries(PROJECT_TYPES).map(([value, { label }]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <Component key={projectType} />
    </div>
  );
}

export default App;
