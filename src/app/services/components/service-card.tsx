import Link from 'next/link';
import cn from 'classnames';
import Text from '@/shared/components/text';

function ServiceCard({
  title,
  description,
  previewSrc,
  href,
  flipped,
  onClick,
}: {
  title: string;
  description: string;
  previewSrc: string;
  href: string;
  flipped: boolean;
  onClick: () => void;
}) {
  return (
    <div className="relative h-68 lg:h-80 perspective-distant group" onClick={onClick}>
      <div
        className={cn(
          'absolute left-0 top-0 w-full h-full bg-cover bg-center backface-hidden transition ease duration-1000 group-hover:rotate-x-180',
          flipped && 'rotate-x-180',
        )}
        style={{ backgroundImage: `url(${previewSrc})` }}
      >
        <div
          className="flex items-end pl-8 pb-12 h-full bg-sky-950/70"
          data-slot="front-card"
        >
          <h3 className="text-xl 2xl:text-2xl font-black text-white">
            {title}
          </h3>
        </div>
      </div>
      <div
        className={cn(
          "z-10 absolute left-0 top-0 w-full h-full text-white bg-sky-950 rotate-x-180 backface-hidden transition ease duration-1000 group-hover:rotate-x-360",
          flipped && 'rotate-x-360',
        )}
        data-slot="back-card"
      >
        <div className="w-full h-full flex flex-col justify-end gap-5 pl-8 pb-14">
          <div className="flex flex-col">
            <h4 className="text-2xl font-black">{title}</h4>
            <Text size="small">{description}</Text>
          </div>
          <Link
            className="
                py-3 px-16 max-w-fit text-[13px] font-medium uppercase border border-white hover:text-sky-950 hover:bg-white
                after:z-[-1] after:bottom-0 after:left-0 after:absolute after:w-full after:h-0 after:bg-sky-950
                hover:after:h-full after:transition-all after:ease after:duration-300
              "
            href={href}
          >
            Читать подробнее
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
