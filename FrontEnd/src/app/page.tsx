'use client';

import { useScale } from '@/hooks/useScale';

export default function Home() {
  const weight = useScale();

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="font-mono text-[12rem] font-bold leading-none text-green-400">
          {weight.toFixed(3)}
        </div>

        <div className="text-4xl font-bold text-green-500">
          KG
        </div>
      </div>
    </div>
  );
}