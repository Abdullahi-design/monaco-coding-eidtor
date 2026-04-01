import { useState } from 'react';
import CodeEditorPanel from './CodeEditorPanel';

const CodingTestPage = ({ problem, onRunCode }) => {
  const [code, setCode] = useState(
    problem.starterCode[problem.defaultLanguage] ?? ''
  );
  const [language, setLanguage] = useState(problem.defaultLanguage);
  const [testResults, setTestResults] = useState([]);
  const [customInput, setCustomInput] = useState(problem.sampleInput.stdin);
  const [isRunning, setIsRunning] = useState(false);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (problem.starterCode[lang]) {
      setCode(problem.starterCode[lang]);
    }
  };

  const handleRunCode = async () => {
    if (!onRunCode) return;
    setIsRunning(true);
    try {
      const results = await onRunCode(code, language, customInput);
      setTestResults(results);
    } finally {
      setIsRunning(false);
    }
  };

  const handleRunTests = async () => {
    if (!onRunCode) return;
    setIsRunning(true);
    try {
      const results = await Promise.all(
        problem.testCases.map((tc) => onRunCode(code, language, tc.stdin))
      );
      setTestResults(results.flat());
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-editor overflow-hidden">
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <CodeEditorPanel
          code={code}
          language={language}
          onCodeChange={setCode}
          onLanguageChange={handleLanguageChange}
          testResults={testResults}
          customInput={customInput}
          onCustomInputChange={setCustomInput}
          onRunCode={handleRunCode}
          onRunTests={handleRunTests}
          isRunning={isRunning}
        />
      </div>
    </div>
  );
};

export default CodingTestPage;
