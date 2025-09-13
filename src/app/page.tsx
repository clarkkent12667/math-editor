'use client';

import React, { useState } from 'react';
import MathEditor from '../components/MathEditor';

export default function Home() {
  const [latex, setLatex] = useState('');

  const handleLatexChange = (latex: string) => {
    setLatex(latex);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-3xl px-4 pt-8 pb-44">
        <MathEditor
          value={latex}
          onChange={handleLatexChange}
        />
      </div>
    </div>
  );
}
