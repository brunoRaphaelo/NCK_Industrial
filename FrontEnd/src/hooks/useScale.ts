// src/hooks/useScale.ts

import { useEffect, useState } from 'react';
import { getWeight } from '@/services/scale.service';

export function useScale() {
  const [weight, setWeight] = useState(0);

  useEffect(() => {
    const interval = setInterval(async () => {
      const data = await getWeight();

      setWeight(data.weight);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return weight;
}