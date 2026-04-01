/**
 * @typedef {{ stdin: string; expectedOutput: string }} SampleIO
 *
 * @typedef {{
 *   name: string;
 *   type: string;
 *   description: string;
 * }} ProblemParameter
 *
 * @typedef {{
 *   id: string;
 *   title: string;
 *   subtitle?: string;
 *   description: string;
 *   functionName: string;
 *   parameters: ProblemParameter[];
 *   returnType: string;
 *   constraints: string[];
 *   sampleInput: SampleIO;
 *   testCases: SampleIO[];
 *   starterCode: Record<string, string>;
 *   defaultLanguage: string;
 * }} CodingProblem
 *
 * @typedef {{
 *   passed: boolean;
 *   input: string;
 *   expected: string;
 *   actual: string;
 *   label?: string;
 * }} TestResult
 */

export {};
