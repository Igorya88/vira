'use client';

import { useEffect, useState } from 'react';
import { data } from './data';
import ServiceCard from '../service-card';
import useCoarsePointer from '@/shared/hooks/use-coarse-pointer';

function ServicesPreview() {
  const [flippedCardId, setFlippedCardId] = useState(0);
  const isCoarse = useCoarsePointer();

  useEffect(() => {
    if (!isCoarse) {
      setFlippedCardId(0);
    }
  }, [isCoarse]);

  return (
    <div
      className="
            flex flex-col lg:flex-row lg:flex-wrap w-full *:w-full *:lg:w-[33.333%] overflow-hidden
          *:even:[&_[data-slot='front-card']]:bg-sky-950/50 *:odd:[&_[data-slot='back-card']]:bg-sky-700
          "
    >
      {data.map((item) => (
        <ServiceCard
          key={item.id}
          title={item.title}
          description={item.description}
          previewSrc={item.previewSrc}
          href={item.href}
          flipped={flippedCardId === item.id}
          onClick={() => isCoarse && setFlippedCardId(item.id)}
        />
      ))}
    </div>
  );
}

export default ServicesPreview;
