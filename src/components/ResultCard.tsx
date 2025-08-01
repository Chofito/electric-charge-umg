import React from 'react';

interface Props {
  result: number;
  unit: string;
}

export const ResultCard: React.FC<Props> = ({ result, unit }) => {
  const formatResult = () => {
    if (unit === 'electrones') {
      return `${Math.round(result)} ${unit}`;
    } else if (unit === 'C') {
      const exponent = Math.floor(Math.log10(Math.abs(result)));
      if (exponent === 0) {
        return `${result.toFixed(3)} ${unit}`;
      } else {
        return `${result.toExponential(3)} ${unit}`;
      }
    } else {
      return `${result} ${unit}`;
    }
  };

  return (
    <div className="border p-4 rounded shadow mb-2">
      <h2 className="font-bold">Resultado</h2>
      <p>{formatResult()}</p>
    </div>
  );
};
