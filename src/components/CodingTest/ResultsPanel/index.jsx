import { useState } from 'react';
import Btn from '../../ui/Btn';

const ResultsPanel = ({
  testResults,
  customInput,
  onCustomInputChange,
  onRunCode,
  onRunTests,
  isRunning,
}) => {
  const [activeTab, setActiveTab] = useState('results');

  return (
    <div className="flex flex-col bg-editor border-t border-dark-600" style={{ height: '220px' }}>
      <div className="flex items-center border-b border-dark-600 flex-shrink-0" style={{ background: '#08031C' }}>
        <div className="flex items-center">
          {[['results', 'Test Results'], ['input', 'Custom Input']].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={[
                'px-xl py-sm text-p-xs font-medium transition-colors border-b-2',
                activeTab === id
                  ? 'text-white border-purple-700'
                  : 'text-dark-400 border-transparent hover:text-dark-300',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-sm ml-auto px-lg">
          <Btn variant="primary" className="px-lg py-sm" onClick={onRunCode} disabled={isRunning}>
            Run Code
          </Btn>
          <Btn variant="primary" className="px-lg py-sm" onClick={onRunTests} disabled={isRunning}>
            Run Tests
          </Btn>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-lg py-sm min-h-0" style={{ background: '#00063A' }}>
        {activeTab === 'results' ? (
          <div className="h-full flex flex-col justify-center">
            {isRunning ? (
              <p className="text-p-xs text-dark-400">Running...</p>
            ) : testResults.length === 0 ? (
              <p className="text-p-xs text-dark-500 font-mono">-- --</p>
            ) : (
              <div className="flex flex-col gap-xs">
                {testResults.map((r, i) => (
                  <div
                    key={i}
                    className={[
                      'flex items-start gap-sm p-sm rounded-xs text-p-xs font-mono border',
                      r.passed
                        ? 'border-green-700 bg-green-900/20 text-green-700'
                        : 'border-red-700 bg-red-900/20 text-red-300',
                    ].join(' ')}
                  >
                    <span className="shrink-0">{r.passed ? '✓' : '✗'}</span>
                    <div>
                      <div>Input: {r.input}</div>
                      <div>Expected: {r.expected}</div>
                      {!r.passed && <div>Got: {r.actual}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <textarea
            className="w-full h-full resize-none bg-transparent text-p-xs font-mono text-dark-300 focus:outline-none placeholder:text-dark-500"
            value={customInput}
            onChange={(e) => onCustomInputChange(e.target.value)}
            placeholder="Enter custom input..."
          />
        )}
      </div>
    </div>
  );
};

export default ResultsPanel;
