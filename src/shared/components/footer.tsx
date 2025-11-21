import LogoIcon from '@/shared/components/icons/logo';
import Container from '@/shared/components/container';
import Section from '@/shared/components/section';
import Link from 'next/link';
import Text from '@/shared/components/text';

function Footer() {
  return (
    <footer className="mt-auto text-white bg-sky-700 pt-[1px]">
      <Section className="py-15 border-t border-white">
        <Container>
          <div className="flex flex-col gap-4 max-w-120">
            <div className="hidden md:flex justify-between gap-4 h-11 items-center">
              <LogoIcon />
              <div className="w-0.5 h-full bg-white" />
              <p className="uppercase font-medium">
                Полный цикл, <b>высокий</b> стандарт
              </p>
            </div>
            <div className="">
              <LogoIcon />
            </div>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-white">
        <Container>
          <div className="flex flex-col md:flex-row gap-6 justify-between">
            <div className="hidden lg:flex flex-col gap-4 max-w-68">
              <p className="uppercase font-bold">Вира</p>
              <ul className="flex flex-col gap-1">
                <li>
                  <Link className="font-medium" href="/">
                    Главная
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/services">
                    Наши услуги
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/spectekhnika">
                    Спецтехника
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/about">
                    О компании
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/">
                    Наши работы
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/partnery">
                    Партенры
                  </Link>
                </li>
                <li>
                  <Link className="font-medium" href="/contacts">
                    Контакты
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-4 max-w-68">
              <p className="uppercase font-bold">Наш главный офис</p>
              <div className="flex flex-col gap-1">
                <Text>
                  301651 Тульская область г. Новомосковск, ул. Транспортная
                  1-Я, дом 48, офис 1
                </Text>
                <Text>
                  <b>E-mail</b>: vira-novomoskovsk@mail.ru
                </Text>
              </div>
            </div>
            <div className="flex flex-col gap-4 max-w-68">
              <p className="uppercase font-bold">Реквизиты организации</p>
              <div className="flex flex-col gap-1">
                <Text>
                  ИНН/КПП 711656708/711601001 ОГРН 1187154019920 р/с
                  40702810066000008705 к/с 30101810300000000608 БИК
                  047003608 Отделение №8604 Сбербанка России г.Тула
                </Text>
              </div>
            </div>
            <div className="flex flex-col gap-4 max-w-68">
              <p className="uppercase font-bold">Менеджмент</p>
              <div className="flex flex-col gap-1">
                <div>
                  <Text className="!font-bold">Генеральный директор</Text>
                  <Text>Гордеев Дмитрий Александрович</Text>
                  <Text>+79056209060</Text>
                </div>
                <div>
                  <Text className="!font-bold">
                    Заместитель генерального директора
                  </Text>
                  <Text>Никишин Юрий Владимирович</Text>
                  <Text>+79154492000</Text>
                </div>
                <div>
                  <Text className="!font-bold">Директор по ТОРиС</Text>
                  <Text>Есин Роман Михайлович</Text>
                  <Text>+79308907292</Text>
                </div>
                <div>
                  <Text className="!font-bold">Начальник снабжения</Text>
                  <Text>Романов Михаил Михайлович</Text>
                  <Text>+79029068946</Text>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="py-6 border-t border-white">
        <Container>
          <div className="flex justify-center">
            <p className="text-xs font-medium uppercase">&copy; Вира 2025</p>
          </div>
        </Container>
      </Section>
    </footer>
  );
}

export default Footer;
