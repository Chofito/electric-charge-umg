import React, { useState } from 'react';

interface Props {
  onSolve: (q: number | null, n: number | null) => void;
}

export const InputForm: React.FC<Props> = ({ onSolve }) => {
  const [q, setQ] = useState<string>('');
  const [n, setN] = useState<string>('');

  const handleSubmit = () => {
    const parsedQ = q ? parseFloat(q) : null;
    const parsedN = n ? parseFloat(n) : null;
    onSolve(parsedQ, parsedN);
  };

  return (
    <div className="p-4 flex flex-col gap-2">
      <label className="font-semibold">
        Carga (Q) en Coulombs (se ingresan los Coulombs en notacion e por
        Javascript y se muestran los electrones):
      </label>
      <input
        type="number"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="border p-2 rounded"
        placeholder="Ej. 3.2e-19"
      />

      <label className="font-semibold">
        Cantidad de electrones (n) (se ingresan los Electrones en enteros y se
        muestran los Coulombs):
      </label>
      <input
        type="number"
        value={n}
        onChange={(e) => setN(e.target.value)}
        className="border p-2 rounded"
        placeholder="Ej. 2.0"
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-2"
        onClick={handleSubmit}
      >
        Calcular
      </button>
    </div>
  );
};
