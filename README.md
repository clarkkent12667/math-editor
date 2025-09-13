# Mathematical Expression Editor

A modern, responsive mathematical expression editor built with Next.js, React, and TypeScript. This application provides an intuitive interface for writing mathematical expressions using LaTeX notation with a comprehensive virtual keyboard.

![Mathematical Expression Editor](https://img.shields.io/badge/Next.js-15.5.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.13-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### ✨ Core Functionality
- **Real-time LaTeX Rendering**: Write mathematical expressions using LaTeX syntax with instant visual feedback
- **Interactive Math Input**: Click-to-type interface with MathQuill integration
- **Virtual Keyboard**: Comprehensive on-screen keyboard with multiple modes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard navigation and screen reader support

### 🎹 Virtual Keyboard Modes

#### Main Mode
- **Numbers**: 0-9 digits
- **Basic Operations**: +, −, ×, ÷, =
- **Powers & Roots**: x², x³, xⁿ, √, ∛, ⁿ√
- **Fractions**: 1/x, a/b templates
- **Navigation**: Arrow keys, backspace, clear

#### ABC Mode
- **Variables**: x, y, z, a, b, c, n, m, i, j, k, t
- **Greek Letters**: π, θ, α, β, γ, δ, ε, λ, μ, σ, φ, ω, ρ, τ, ψ, ξ, ζ, η, κ, ν, χ, υ

#### Functions Mode
- **Trigonometric**: sin, cos, tan, arcsin, arccos, arctan, sec, csc, cot
- **Logarithmic**: log, ln, log₂, log₁₀
- **Exponential**: eˣ, 2ˣ, 10ˣ
- **Hyperbolic**: sinh, cosh, tanh
- **Other Functions**: abs, max, min, gcd, lcm, mod, floor, ceil, round, factorial

#### Symbols Mode
- **Relations**: <, >, ≤, ≥, ≠, ≈, ≡, ∝, ∼, ≅
- **Set Theory**: ∈, ∉, ∪, ∩, ⊂, ⊃, ⊆, ⊇, ∅, ℕ, ℤ, ℚ, ℝ, ℂ
- **Special Symbols**: ∞, ±, ∓, ∇, ∂, ∫, ∑, ∏, ∮, ∴, ∵

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Frontend**: React 19.1.0 with TypeScript 5.0
- **Styling**: TailwindCSS 4.1.13
- **Math Rendering**: MathQuill 0.10.1-a + KaTeX 0.16.22
- **Fonts**: Geist Sans & Geist Mono
- **Build Tool**: Turbopack (Next.js built-in)

## 📦 Dependencies

### Core Dependencies
```json
{
  "katex": "^0.16.22",           // LaTeX math rendering
  "mathquill": "^0.10.1-a",     // Interactive math input
  "next": "15.5.3",             // React framework
  "react": "19.1.0",            // UI library
  "react-dom": "19.1.0",        // React DOM
  "react-katex": "^3.1.0",      // React KaTeX integration
  "react-mathquill": "^1.0.4"   // React MathQuill integration
}
```

### Development Dependencies
```json
{
  "@types/katex": "^0.16.7",    // TypeScript definitions
  "@types/react": "^19",        // React TypeScript types
  "eslint": "^9",               // Code linting
  "tailwindcss": "^4.1.13",     // CSS framework
  "typescript": "^5"            // Type checking
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/mathematical-expression-editor.git
   cd mathematical-expression-editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production with Turbopack
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── math/              # Math editor page
│       └── page.tsx       # Dedicated math page
└── components/            # React components
    └── MathEditor.tsx     # Main math editor component
```

## 🎯 Usage

### Basic Usage

The `MathEditor` component can be used in any React application:

```tsx
import MathEditor from './components/MathEditor';

function App() {
  const [latex, setLatex] = useState('');

  const handleLatexChange = (latex: string) => {
    setLatex(latex);
    console.log('Current LaTeX:', latex);
  };

  return (
    <MathEditor
      value={latex}
      onChange={handleLatexChange}
    />
  );
}
```

### Component Props

```tsx
interface MathEditorProps {
  value?: string;           // Initial LaTeX value
  onChange?: (latex: string) => void;  // Callback for value changes
  placeholder?: string;     // Placeholder text (optional)
}
```

### Example Mathematical Expressions

Try these LaTeX expressions:

- **Quadratic Formula**: `x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`
- **Integral**: `\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}`
- **Summation**: `\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`
- **Matrix**: `\begin{pmatrix} a & b \\ c & d \end{pmatrix}`
- **Limit**: `\lim_{x \to 0} \frac{\sin x}{x} = 1`

## 🎨 Customization

### Styling
The component uses TailwindCSS classes and can be customized by modifying the className props in `MathEditor.tsx`.

### Keyboard Layout
Add or modify keyboard keys by editing the `keyboardModes` object in `MathEditor.tsx`:

```tsx
const keyboardModes: Record<KeyboardMode, KeyboardModeData> = {
  main: {
    keys: [
      { label: 'Custom', action: 'write', value: '\\custom', ariaLabel: 'Custom function' },
      // ... other keys
    ],
  },
  // ... other modes
};
```

### MathQuill Styling
Customize the math input appearance by modifying the `mathQuillStyles` CSS in `MathEditor.tsx`.

## 🔧 Development

### Code Style
- Uses ESLint for code linting
- Follows TypeScript best practices
- Implements accessibility features (ARIA labels, keyboard navigation)
- Uses descriptive variable and function names

### Key Features Implementation
- **SSR Compatibility**: Uses dynamic imports to prevent server-side rendering issues
- **Client-side Hydration**: Properly handles client-side state initialization
- **Memory Management**: Uses useCallback for performance optimization
- **Accessibility**: Full keyboard navigation and screen reader support

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically with zero configuration

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [MathQuill](https://github.com/mathquill/mathquill) - Interactive math input
- [KaTeX](https://katex.org/) - Fast math typesetting
- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - CSS framework

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Review the code examples

---

**Made with ❤️ using Next.js, React, and TypeScript**
