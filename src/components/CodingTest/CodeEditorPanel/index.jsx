import { useRef } from 'react';
import MonacoEditor from '@monaco-editor/react';
import ResultsPanel from '../ResultsPanel';

const LANGUAGES = [
  { value: 'python', label: 'Python' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
];

const editorOptions = {
  fontSize: 13,
  fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
  fontLigatures: true,
  lineHeight: 20,
  minimap: { enabled: false },
  scrollbar: { verticalScrollbarSize: 4, horizontalScrollbarSize: 4 },
  lineNumbers: 'on',
  lineNumbersMinChars: 3,
  glyphMargin: false,
  folding: false,
  renderLineHighlight: 'line',
  cursorStyle: 'line',
  cursorBlinking: 'smooth',
  automaticLayout: true,
  formatOnPaste: false,
  autoClosingBrackets: 'always',
  autoClosingQuotes: 'always',
  bracketPairColorization: { enabled: false },
  wordWrap: 'off',
  padding: { top: 12, bottom: 12 },
  scrollBeyondLastLine: false,
  smoothScrolling: true,
  overviewRulerLanes: 0,
  overviewRulerBorder: false,
  hideCursorInOverviewRuler: true,
  contextmenu: true,
  quickSuggestions: false,
  parameterHints: { enabled: false },
  suggestOnTriggerCharacters: false,
  hover: { enabled: false },
  codeLens: false,
  links: false,
  stickyScroll: { enabled: false },
  renderWhitespace: 'none',
};

const handleBeforeMount = (monaco) => {
  monaco.editor.defineTheme('monaco-navy', {
    base: 'vs-dark',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': '#00063A',
      'editor.lineHighlightBackground': '#020F52',
      'editorLineNumber.foreground': '#3D4B6B',
      'editorLineNumber.activeForeground': '#7B8EC8',
      'editor.selectionBackground': '#1E3A5F',
      'editorCursor.foreground': '#A8B4D8',
    },
  });
};

const CodeEditorPanel = ({
  code,
  language,
  onCodeChange,
  onLanguageChange,
  testResults,
  customInput,
  onCustomInputChange,
  onRunCode,
  onRunTests,
  isRunning,
}) => {
  const editorRef = useRef(null);

  return (
    <div className="flex flex-col flex-1 min-w-0 overflow-hidden bg-editor">
      <div className="flex items-center justify-end px-lg border-b border-dark-600 flex-shrink-0" style={{ height: '36px', background: '#08031C' }}>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="text-dark-300 text-p-xs rounded-xs px-sm py-xs focus:outline-none cursor-pointer"
          style={{ background: '#00063A', border: '1px solid #08031C' }}
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value} style={{ background: '#00063A', borderBottom: '1px solid #08031C' }}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <MonacoEditor
          height="100%"
          width="100%"
          language={language}
          value={code}
          theme="monaco-navy"
          options={editorOptions}
          beforeMount={handleBeforeMount}
          onMount={(editor) => { editorRef.current = editor; }}
          onChange={(val) => onCodeChange(val ?? '')}
          loading={
            <div className="flex items-center justify-center h-full bg-editor text-dark-400 text-p-xs">
              Loading editor...
            </div>
          }
        />
      </div>

      <ResultsPanel
        testResults={testResults}
        customInput={customInput}
        onCustomInputChange={onCustomInputChange}
        onRunCode={onRunCode}
        onRunTests={onRunTests}
        isRunning={isRunning}
      />
    </div>
  );
};

export default CodeEditorPanel;
