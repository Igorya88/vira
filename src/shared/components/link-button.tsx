import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function LinkButton({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={url}
      className="relative flex justify-between py-2 text-header-vs text-on-surface font-medium uppercase hover:px-3
        after:z-0 after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-on-surface after:content-['']
        hover:after:h-full hover:text-white after:transition-all after:duration-300 after:ease-[cubic-bezier(0.215, 0.61, 0.355, 1)]
        transition-all duration-300 ease-[cubic-bezier(0.215, 0.61, 0.355, 1)]
      "
    >
      <span className="z-10">{children}</span>
      <ArrowRight className="z-10" size={16} absoluteStrokeWidth />
    </Link>
  );
}

export default LinkButton;
