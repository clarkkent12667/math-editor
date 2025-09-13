'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import 'mathquill/build/mathquill.css';

// Dynamic import with SSR disabled
const EditableMathField = dynamic(
  () => import('react-mathquill').then((mod) => mod.EditableMathField),
  { ssr: false }
);

interface MathEditorProps {
  value?: string;
  onChange?: (latex: string) => void;
  placeholder?: string;
}

interface KeyboardKey {
  label: string;
  action: 'write' | 'cmd' | 'keystroke' | 'func';
  value: string;
  ariaLabel: string;
}

type KeyboardMode = 'main' | 'abc' | 'funcs' | 'symbs';

interface KeyboardModeData {
  keys: KeyboardKey[];
}

const keyboardModes: Record<KeyboardMode, KeyboardModeData> = {
  main: {
    keys: [
      // Numbers
      { label: '0', action: 'write', value: '0', ariaLabel: 'Zero' },
      { label: '1', action: 'write', value: '1', ariaLabel: 'One' },
      { label: '2', action: 'write', value: '2', ariaLabel: 'Two' },
      { label: '3', action: 'write', value: '3', ariaLabel: 'Three' },
      { label: '4', action: 'write', value: '4', ariaLabel: 'Four' },
      { label: '5', action: 'write', value: '5', ariaLabel: 'Five' },
      { label: '6', action: 'write', value: '6', ariaLabel: 'Six' },
      { label: '7', action: 'write', value: '7', ariaLabel: 'Seven' },
      { label: '8', action: 'write', value: '8', ariaLabel: 'Eight' },
      { label: '9', action: 'write', value: '9', ariaLabel: 'Nine' },
      // Basic operators
      { label: '+', action: 'write', value: '+', ariaLabel: 'Plus' },
      { label: '−', action: 'write', value: '-', ariaLabel: 'Minus' },
      { label: '×', action: 'write', value: '\\cdot', ariaLabel: 'Multiply' },
      { label: '÷', action: 'write', value: '\\div', ariaLabel: 'Divide' },
      { label: '=', action: 'write', value: '=', ariaLabel: 'Equals' },
      // Basic symbols
      { label: '(', action: 'write', value: '(', ariaLabel: 'Left parenthesis' },
      { label: ')', action: 'write', value: ')', ariaLabel: 'Right parenthesis' },
      { label: '.', action: 'write', value: '.', ariaLabel: 'Decimal point' },
      // Powers and roots
      { label: 'x²', action: 'write', value: '^2', ariaLabel: 'Square' },
      { label: 'x³', action: 'write', value: '^3', ariaLabel: 'Cube' },
      { label: 'xⁿ', action: 'write', value: '^', ariaLabel: 'Power' },
      { label: '√', action: 'write', value: '\\sqrt{}', ariaLabel: 'Square root' },
      { label: '∛', action: 'write', value: '\\sqrt[3]{}', ariaLabel: 'Cube root' },
      { label: 'ⁿ√', action: 'write', value: '\\sqrt[n]{}', ariaLabel: 'Nth root' },
      // Fractions
      { label: '1/x', action: 'write', value: '\\frac{1}{}', ariaLabel: 'Fraction' },
      { label: 'a/b', action: 'write', value: '\\frac{}{}', ariaLabel: 'Fraction' },
      // Navigation
      { label: '←', action: 'keystroke', value: 'Left', ariaLabel: 'Move cursor left' },
      { label: '→', action: 'keystroke', value: 'Right', ariaLabel: 'Move cursor right' },
      { label: '⌫', action: 'keystroke', value: 'Backspace', ariaLabel: 'Backspace' },
      { label: 'Clear', action: 'cmd', value: 'clear', ariaLabel: 'Clear all' },
    ],
  },
  abc: {
    keys: [
      // Variables
      { label: 'x', action: 'write', value: 'x', ariaLabel: 'Variable x' },
      { label: 'y', action: 'write', value: 'y', ariaLabel: 'Variable y' },
      { label: 'z', action: 'write', value: 'z', ariaLabel: 'Variable z' },
      { label: 'a', action: 'write', value: 'a', ariaLabel: 'Variable a' },
      { label: 'b', action: 'write', value: 'b', ariaLabel: 'Variable b' },
      { label: 'c', action: 'write', value: 'c', ariaLabel: 'Variable c' },
      { label: 'n', action: 'write', value: 'n', ariaLabel: 'Variable n' },
      { label: 'm', action: 'write', value: 'm', ariaLabel: 'Variable m' },
      { label: 'i', action: 'write', value: 'i', ariaLabel: 'Variable i' },
      { label: 'j', action: 'write', value: 'j', ariaLabel: 'Variable j' },
      { label: 'k', action: 'write', value: 'k', ariaLabel: 'Variable k' },
      { label: 't', action: 'write', value: 't', ariaLabel: 'Variable t' },
      // Greek letters
      { label: 'π', action: 'write', value: '\\pi', ariaLabel: 'Pi' },
      { label: 'θ', action: 'write', value: '\\theta', ariaLabel: 'Theta' },
      { label: 'α', action: 'write', value: '\\alpha', ariaLabel: 'Alpha' },
      { label: 'β', action: 'write', value: '\\beta', ariaLabel: 'Beta' },
      { label: 'γ', action: 'write', value: '\\gamma', ariaLabel: 'Gamma' },
      { label: 'δ', action: 'write', value: '\\delta', ariaLabel: 'Delta' },
      { label: 'ε', action: 'write', value: '\\epsilon', ariaLabel: 'Epsilon' },
      { label: 'λ', action: 'write', value: '\\lambda', ariaLabel: 'Lambda' },
      { label: 'μ', action: 'write', value: '\\mu', ariaLabel: 'Mu' },
      { label: 'σ', action: 'write', value: '\\sigma', ariaLabel: 'Sigma' },
      { label: 'φ', action: 'write', value: '\\phi', ariaLabel: 'Phi' },
      { label: 'ω', action: 'write', value: '\\omega', ariaLabel: 'Omega' },
      { label: 'ρ', action: 'write', value: '\\rho', ariaLabel: 'Rho' },
      { label: 'τ', action: 'write', value: '\\tau', ariaLabel: 'Tau' },
      { label: 'ψ', action: 'write', value: '\\psi', ariaLabel: 'Psi' },
      { label: 'ξ', action: 'write', value: '\\xi', ariaLabel: 'Xi' },
      { label: 'ζ', action: 'write', value: '\\zeta', ariaLabel: 'Zeta' },
      { label: 'η', action: 'write', value: '\\eta', ariaLabel: 'Eta' },
      { label: 'κ', action: 'write', value: '\\kappa', ariaLabel: 'Kappa' },
      { label: 'ν', action: 'write', value: '\\nu', ariaLabel: 'Nu' },
      { label: 'χ', action: 'write', value: '\\chi', ariaLabel: 'Chi' },
      { label: 'υ', action: 'write', value: '\\upsilon', ariaLabel: 'Upsilon' },
    ],
  },
  funcs: {
    keys: [
      // Trigonometric functions
      { label: 'sin', action: 'write', value: '\\sin', ariaLabel: 'Sine' },
      { label: 'cos', action: 'write', value: '\\cos', ariaLabel: 'Cosine' },
      { label: 'tan', action: 'write', value: '\\tan', ariaLabel: 'Tangent' },
      { label: 'sin⁻¹', action: 'write', value: '\\arcsin', ariaLabel: 'Arcsine' },
      { label: 'cos⁻¹', action: 'write', value: '\\arccos', ariaLabel: 'Arccosine' },
      { label: 'tan⁻¹', action: 'write', value: '\\arctan', ariaLabel: 'Arctangent' },
      { label: 'sec', action: 'write', value: '\\sec', ariaLabel: 'Secant' },
      { label: 'csc', action: 'write', value: '\\csc', ariaLabel: 'Cosecant' },
      { label: 'cot', action: 'write', value: '\\cot', ariaLabel: 'Cotangent' },
      // Logarithmic functions
      { label: 'log', action: 'write', value: '\\log', ariaLabel: 'Logarithm' },
      { label: 'ln', action: 'write', value: '\\ln', ariaLabel: 'Natural logarithm' },
      { label: 'log₂', action: 'write', value: '\\log_2', ariaLabel: 'Logarithm base 2' },
      { label: 'log₁₀', action: 'write', value: '\\log_{10}', ariaLabel: 'Logarithm base 10' },
      // Exponential functions
      { label: 'eˣ', action: 'write', value: 'e^', ariaLabel: 'Exponential' },
      { label: '2ˣ', action: 'write', value: '2^', ariaLabel: 'Power of 2' },
      { label: '10ˣ', action: 'write', value: '10^', ariaLabel: 'Power of 10' },
      // Hyperbolic functions
      { label: 'sinh', action: 'write', value: '\\sinh', ariaLabel: 'Hyperbolic sine' },
      { label: 'cosh', action: 'write', value: '\\cosh', ariaLabel: 'Hyperbolic cosine' },
      { label: 'tanh', action: 'write', value: '\\tanh', ariaLabel: 'Hyperbolic tangent' },
      // Other functions
      { label: 'abs', action: 'write', value: '\\left|\\right|', ariaLabel: 'Absolute value' },
      { label: 'max', action: 'write', value: '\\max', ariaLabel: 'Maximum' },
      { label: 'min', action: 'write', value: '\\min', ariaLabel: 'Minimum' },
      { label: 'gcd', action: 'write', value: '\\gcd', ariaLabel: 'Greatest common divisor' },
      { label: 'lcm', action: 'write', value: '\\text{lcm}', ariaLabel: 'Least common multiple' },
      { label: 'mod', action: 'write', value: '\\bmod', ariaLabel: 'Modulo' },
      { label: 'floor', action: 'write', value: '\\lfloor\\rfloor', ariaLabel: 'Floor function' },
      { label: 'ceil', action: 'write', value: '\\lceil\\rceil', ariaLabel: 'Ceiling function' },
      { label: 'round', action: 'write', value: '\\text{round}', ariaLabel: 'Round function' },
      { label: 'fact', action: 'write', value: '!', ariaLabel: 'Factorial' },
    ],
  },
  symbs: {
    keys: [
      // Relations
      { label: '<', action: 'write', value: '<', ariaLabel: 'Less than' },
      { label: '>', action: 'write', value: '>', ariaLabel: 'Greater than' },
      { label: '≤', action: 'write', value: '\\leq', ariaLabel: 'Less than or equal' },
      { label: '≥', action: 'write', value: '\\geq', ariaLabel: 'Greater than or equal' },
      { label: '≠', action: 'write', value: '\\neq', ariaLabel: 'Not equal' },
      { label: '≈', action: 'write', value: '\\approx', ariaLabel: 'Approximately equal' },
      { label: '≡', action: 'write', value: '\\equiv', ariaLabel: 'Equivalent' },
      { label: '∝', action: 'write', value: '\\propto', ariaLabel: 'Proportional to' },
      { label: '∼', action: 'write', value: '\\sim', ariaLabel: 'Similar to' },
      { label: '≅', action: 'write', value: '\\cong', ariaLabel: 'Congruent to' },
      // Set theory
      { label: '∈', action: 'write', value: '\\in', ariaLabel: 'Element of' },
      { label: '∉', action: 'write', value: '\\notin', ariaLabel: 'Not element of' },
      { label: '∪', action: 'write', value: '\\cup', ariaLabel: 'Union' },
      { label: '∩', action: 'write', value: '\\cap', ariaLabel: 'Intersection' },
      { label: '⊂', action: 'write', value: '\\subset', ariaLabel: 'Subset' },
      { label: '⊃', action: 'write', value: '\\supset', ariaLabel: 'Superset' },
      { label: '⊆', action: 'write', value: '\\subseteq', ariaLabel: 'Subset or equal' },
      { label: '⊇', action: 'write', value: '\\supseteq', ariaLabel: 'Superset or equal' },
      { label: '∅', action: 'write', value: '\\emptyset', ariaLabel: 'Empty set' },
      { label: 'ℕ', action: 'write', value: '\\mathbb{N}', ariaLabel: 'Natural numbers' },
      { label: 'ℤ', action: 'write', value: '\\mathbb{Z}', ariaLabel: 'Integers' },
      { label: 'ℚ', action: 'write', value: '\\mathbb{Q}', ariaLabel: 'Rational numbers' },
      { label: 'ℝ', action: 'write', value: '\\mathbb{R}', ariaLabel: 'Real numbers' },
      { label: 'ℂ', action: 'write', value: '\\mathbb{C}', ariaLabel: 'Complex numbers' },
      // Special symbols
      { label: '∞', action: 'write', value: '\\infty', ariaLabel: 'Infinity' },
      { label: '±', action: 'write', value: '\\pm', ariaLabel: 'Plus minus' },
      { label: '∓', action: 'write', value: '\\mp', ariaLabel: 'Minus plus' },
      { label: '∇', action: 'write', value: '\\nabla', ariaLabel: 'Nabla' },
      { label: '∂', action: 'write', value: '\\partial', ariaLabel: 'Partial derivative' },
      { label: '∫', action: 'write', value: '\\int', ariaLabel: 'Integral' },
      { label: '∑', action: 'write', value: '\\sum', ariaLabel: 'Summation' },
      { label: '∏', action: 'write', value: '\\prod', ariaLabel: 'Product' },
      { label: '∮', action: 'write', value: '\\oint', ariaLabel: 'Contour integral' },
      { label: '∴', action: 'write', value: '\\therefore', ariaLabel: 'Therefore' },
      { label: '∵', action: 'write', value: '\\because', ariaLabel: 'Because' },
    ],
  },
};

const MathEditor: React.FC<MathEditorProps> = ({
  value = '',
  onChange,
}) => {
  const [latex, setLatex] = useState(value);
  const [isClient, setIsClient] = useState(false);
  const [activeMode, setActiveMode] = useState<KeyboardMode>('main');
  const mathFieldRef = useRef<unknown>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    setLatex(value);
  }, [value]);

  const handleMathQuillDidMount = useCallback((mathField: unknown) => {
    mathFieldRef.current = mathField;
  }, []);

  const handleLatexChange = useCallback((mathField: unknown) => {
    const latex = (mathField as { latex(): string }).latex();
    setLatex(latex);
    onChange?.(latex);
  }, [onChange]);

  const handleKeyClick = useCallback((key: KeyboardKey) => {
    if (!mathFieldRef.current) return;
    const mathField = mathFieldRef.current as { write(value: string): void; latex(value?: string): string; keystroke(key: string): void; cmd(value: string): void; focus(): void };

    const { action, value } = key;

    switch (action) {
      case 'write':
        mathField.write(value);
        break;
      case 'cmd':
        if (value === 'clear') {
          mathField.latex('');
          setLatex('');
          onChange?.('');
        }
        break;
      case 'keystroke':
        if (value === 'Left') {
          mathField.keystroke('Left');
        } else if (value === 'Right') {
          mathField.keystroke('Right');
        } else if (value === 'Backspace') {
          mathField.keystroke('Backspace');
        }
        break;
      case 'func':
        mathField.cmd(value);
        break;
    }

    // Return focus to the math field
    mathField.focus();
  }, [onChange]);

  const handleModeChange = useCallback((mode: KeyboardMode) => {
    setActiveMode(mode);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50">
        <div className="text-gray-500">Loading math editor...</div>
      </div>
    );
  }

  return (
    <>
      {/* Main Content with bottom padding for keyboard */}
      <div className="w-full pb-52">
        {/* Math Input Field */}
        <div className="rounded-xl border border-slate-300 bg-white text-slate-900 px-3 py-3 focus-within:ring-2 focus-within:ring-blue-600">
          <EditableMathField
            latex={latex}
            onChange={handleLatexChange}
            mathquillDidMount={handleMathQuillDidMount}
            className="w-full min-h-[64px] text-lg text-slate-900"
          />
        </div>
      </div>

      {/* Fixed Bottom Keyboard */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-2 py-2">
          <div className="flex gap-1">
            {/* Left side: Math keys grid */}
            <div className="flex-1">
              <div className="grid grid-cols-8 gap-1">
                {keyboardModes[activeMode].keys.map((key, keyIndex) => (
                  <button
                    key={keyIndex}
                    onClick={() => handleKeyClick(key)}
                    className="h-10 md:h-12 px-2 text-sm font-medium text-white bg-slate-700 rounded hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors w-full"
                    aria-label={key.ariaLabel}
                    tabIndex={0}
                  >
                    {key.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right side: Mode buttons sidebar */}
            <div className="w-16 flex flex-col space-y-1">
              <button
                onClick={() => handleModeChange('main')}
                className={`h-10 md:h-12 px-3 text-sm font-medium rounded transition-colors ${
                  activeMode === 'main'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                aria-label="Main keyboard mode"
                aria-pressed={activeMode === 'main'}
                tabIndex={0}
              >
                Main
              </button>
              <button
                onClick={() => handleModeChange('abc')}
                className={`h-10 md:h-12 px-3 text-sm font-medium rounded transition-colors ${
                  activeMode === 'abc'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                aria-label="ABC keyboard mode"
                aria-pressed={activeMode === 'abc'}
                tabIndex={0}
              >
                ABC
              </button>
              <button
                onClick={() => handleModeChange('funcs')}
                className={`h-10 md:h-12 px-3 text-sm font-medium rounded transition-colors ${
                  activeMode === 'funcs'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                aria-label="Functions keyboard mode"
                aria-pressed={activeMode === 'funcs'}
                tabIndex={0}
              >
                Funcs
              </button>
              <button
                onClick={() => handleModeChange('symbs')}
                className={`h-10 md:h-12 px-3 text-sm font-medium rounded transition-colors ${
                  activeMode === 'symbs'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                aria-label="Symbols keyboard mode"
                aria-pressed={activeMode === 'symbs'}
                tabIndex={0}
              >
                Symbs
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MathEditor;

// CSS overrides for MathQuill to ensure dark text and visible cursor
const mathQuillStyles = `
  .mq-editable-field,
  .mq-editable-field *,
  .mq-math-mode,
  .mq-math-mode *,
  .mq-text-mode,
  .mq-text-mode * {
    color: rgb(15 23 42) !important; /* text-slate-900 */
  }
  
  .mq-cursor {
    border-left-color: rgb(37 99 235) !important; /* blue-600 */
    border-left-width: 2px !important;
  }
  
  .mq-selection {
    background-color: rgba(59, 130, 246, 0.15) !important; /* blue-500 with opacity */
    color: rgb(15 23 42) !important; /* text-slate-900 */
  }
  
  .mq-editable-field.mq-focused {
    outline: none !important;
  }
  
  .mq-editable-field::placeholder {
    color: rgb(148 163 184) !important; /* text-slate-400 */
  }
`;

// Inject styles into the document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = mathQuillStyles;
  document.head.appendChild(styleElement);
}
