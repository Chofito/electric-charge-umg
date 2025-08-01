import React, { useState } from 'react';
import { solveN, solveQ } from './utils/calculator';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';

export default function App() {
  const [result, setResult] = useState<{ result: number; unit: string } | null>(
    null,
  );

  const handleSolve = (q: number | null, n: number | null) => {
    if (q !== null && n === null) {
      setResult({ result: solveN(q), unit: 'electrones' });
    } else if (n !== null && q === null) {
      setResult({ result: solveQ(n), unit: 'C' });
    } else {
      setResult(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Calculadora de Carga Eléctrica
      </h1>
      <InputForm onSolve={handleSolve} />
      {result && <ResultCard result={result.result} unit={result.unit} />}
    </div>
  );
}
