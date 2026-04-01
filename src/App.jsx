import CodingTestPage from './components/CodingTest/CodingTestPage';

const fizzBuzzProblem = {
  id: 'fizzbuzz',
  title: 'FizzBuzz',
  subtitle: "We'd like to test your coding skills.",
  description:
    "Given a number n, for each integer i in the range from 1 to n inclusive, print one value per line as follows: if i is a multiple of both 3 and 5, print FizzBuzz; if i is only a multiple of 3, print Fizz; if i is only a multiple of 5, print Buzz; otherwise, print the value of i.",
  functionName: 'fizzBuzz',
  parameters: [
    { name: 'n', type: 'INTEGER', description: 'the upper limit of the range' },
  ],
  returnType: 'void',
  constraints: [
    '0 ≤ n ≤ 2 × 10⁵',
  ],
  sampleInput: {
    stdin: '5',
    expectedOutput: '1\n2\nFizz\n4\nBuzz',
  },
  testCases: [
    { stdin: '5',  expectedOutput: '1\n2\nFizz\n4\nBuzz' },
    { stdin: '15', expectedOutput: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' },
  ],
  defaultLanguage: 'python',
  starterCode: {
    python: `def fizzBuzz(n):
    for i in range(1, n + 1):
        if i % 15 == 0:
            print("FizzBuzz")
        elif i % 3 == 0:
            print("Fizz")
        elif i % 5 == 0:
            print("Buzz")
        else:
            print(i)

if __name__ == "__main__":
    n = int(input())
    fizzBuzz(n)
`,
    javascript: `function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}

const n = parseInt(require("fs").readFileSync("/dev/stdin", "utf8").trim());
fizzBuzz(n);
`,
    typescript: `function fizzBuzz(n: number): void {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
  }
}

const n = parseInt(require("fs").readFileSync("/dev/stdin", "utf8").trim());
fizzBuzz(n);
`,
    java: `import java.util.Scanner;

public class Solution {
    static void fizzBuzz(int n) {
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) System.out.println("FizzBuzz");
            else if (i % 3 == 0) System.out.println("Fizz");
            else if (i % 5 == 0) System.out.println("Buzz");
            else System.out.println(i);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        fizzBuzz(sc.nextInt());
    }
}
`,
  },
};

const mockRunCode = async (code, language, input) => {
  await new Promise((r) => setTimeout(r, 600));
  const n = parseInt(input.trim(), 10);
  if (isNaN(n)) {
    return [{ passed: false, input, expected: '(valid output)', actual: 'Invalid input', label: 'Custom' }];
  }
  const lines = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) lines.push('FizzBuzz');
    else if (i % 3 === 0) lines.push('Fizz');
    else if (i % 5 === 0) lines.push('Buzz');
    else lines.push(String(i));
  }
  const actual = lines.join('\n');
  const expected = fizzBuzzProblem.testCases.find((t) => t.stdin === input.trim())?.expectedOutput ?? actual;
  return [{ passed: actual === expected, input, expected, actual, label: `n = ${n}` }];
};

const App = () => (
  <CodingTestPage
    problem={fizzBuzzProblem}
    onNext={() => alert('Proceeding to next question...')}
    onRunCode={mockRunCode}
  />
);

export default App;
