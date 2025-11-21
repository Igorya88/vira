import Link from 'next/link';
import LogoIcon from '@/shared/components/icons/logo';
import { cva } from 'class-variance-authority';
import MobileMenu from './mobile-menu';

const header = cva([], {
  variants: {
    intent: {
      hero: ['text-white', 'border-white'],
      base: ['text-secondary', 'border-on-surface'],
    },
  },
});

const icon = cva([], {
  variants: {
    intent: {
      hero: ['text-white'],
      base: ['text-on-surface'],
    },
  },
});

const navLink = cva(
  [
    'flex',
    'grow',
    'justify-center',
    'items-center',
    'px-2',
    'text-header-vs',
    'font-medium',
    'uppercase',
    'text-inherit',
    'border-l',
    'border-inherit',
  ],
  {
    variants: {
      intent: {
        hero: ['hover:bg-sky-500'],
        base: ['hover:text-white', 'hover:bg-sky-600'],
      },
    },
  },
);

function Header({ intent = 'base' }: { intent?: 'hero' | 'base' }) {
  const secondaryLinks = [
    { id: 1, href: '/contacts', text: 'Контакты' },
    { id: 2, href: '/partnery', text: 'Партнеры' },
  ];

  const links = [
    { id: 1, href: '/services', text: 'Наши услуги' },
    { id: 2, href: '/spectekhnika', text: 'Спецтехника' },
    { id: 3, href: '/about', text: 'О компании' },
    { id: 4, href: '/nashi-raboty', text: 'Наши работы' },
  ];

  return (
    <header className={header({ intent })}>
      <div className="hidden lg:flex justify-end h-10">
        <div className="flex items-center gap-6 flex-[0_0_50%] pl-25 border-l border-inherit">
          {secondaryLinks.map(({ id, href, text }) => (
            <Link
              key={id}
              href={href}
              className="text-header-es text-inherit uppercase font-medium"
            >
              {text}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex lg:border-t border-b h-20 border-inherit">
        <div className="flex-[0_0_50%] py-5 px-6 lg:pl-36">
          <Link href="/">
            <LogoIcon className={icon({ intent })} />
          </Link>
        </div>
        <div className="hidden lg:flex flex-[0_0_50%]">
          {links.map(({ id, href, text }) => (
            <Link key={id} href={href} className={navLink({ intent })}>
              {text}
            </Link>
          ))}
        </div>
        <div className="flex lg:hidden flex-[0_0_50%] justify-end items-center px-6">
          <MobileMenu intent={intent} />
        </div>
      </div>
    </header>
  );
}

export default Header;
