import { Check } from 'lucide-react';
import Text from '@/shared/components/text';
import Image, { StaticImageData } from 'next/image';

function HeavyEquipmentPreview({
  title,
  imageSrc,
  description,
}: {
  title: string;
  imageSrc: StaticImageData;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1 py-6 md:px-6">
      <div className="flex gap-3">
        <Check className="text-tertiary" size={24} absoluteStrokeWidth />
        <Text className="text-secondary !font-bold">
          {title}
        </Text>
      </div>
      <div className="relative h-35 pl-9">
        <Image
          className="max-h-full w-auto"
          src={imageSrc}
          quality={100}
          alt="ekskavatory-pogruzchiki"
        />
      </div>
      <Text className="pl-9 text-on-surface">
        {description}
      </Text>
    </div>
  );
}

export default HeavyEquipmentPreview;
