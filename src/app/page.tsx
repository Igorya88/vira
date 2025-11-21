'use client';

import Image from 'next/image';
import Header from '@/shared/components/header';
import MouseIcon from '@/shared/components/icons/mouse';
import LinkButton from '@/shared/components/link-button';
import useScrollReval from '@/shared/hooks/use-scroll-reval';
import Text from '@/shared/components/text';
import ServicePreview from './components/service-preview';
import Title from '@/shared/components/title';

export default function Home() {
  const reval_0_Ref = useScrollReval();
  const reval_rel_0_Ref = useScrollReval({ relative: true });
  const reval_rel_1_Ref = useScrollReval({ delay: 100, relative: true });

  return (
    <div>
      <section
        className="relative overflow-hidden flex flex-col lg:min-h-[calc(100vh-40px)] bg-sky-950/80
          lg:after:right-[50%] lg:after:bottom-0 lg:after:absolute lg:after:w-[3px] lg:after:h-12
          lg:after:bg-white lg:after:animate-bleamY lg:after:content-['']
        "
      >
        <video
          loop
          autoPlay
          muted
          playsInline
          controls={false}
          className="pointer-events-none z-[-1] top-0 left-0 absolute w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <Header intent="hero" />
        <div className="flex flex-col lg:flex-row grow gap-6 lg:gap-0 text-white">
          <div className="flex-[0_0_50%] pt-26 lg:pt-48 px-6 2xl:pl-48 lg:pl-14">
            <div className="flex flex-col gap-7 max-w-120">
              <Text size="large" className="uppercase">
                Вира
              </Text>
              <div className="overflow-hidden">
                <h2
                  ref={reval_rel_0_Ref}
                  className="text-4xl lg:text-5xl 2xl:text-6xl 2xl:leading-14 relative-reval"
                >
                  <span className="font-bold">Строительная</span> компания{' '}
                  <span className="font-bold">полного</span> цикла
                </h2>
              </div>
            </div>
          </div>
          <div className="flex flex-col flex-[0_0_50%] lg:border-l lg:border-white">
            <div className="flex flex-col justify-end flex-[0_0_60%] pb-8 px-6 lg:px-18 2xl:pr-42">
              <div className="overflow-hidden">
                <Text
                  ref={reval_rel_1_Ref}
                  className="relative-reval"
                  size="large"
                >
                  ООО ВИРА – строительная компания со многолетним опытом работы
                  на рынке и проверенной репутацией. Нашими клиентами являются
                  частные лица, небольшие организации и крупные предприятия. Мы
                  готовы выполнить любые виды строительных работ качественно,
                  оперативно, недорого. Сотрудничество с нашей компанией
                  гарантированно принесёт только положительные эмоции.
                </Text>
              </div>
            </div>
            <div className="flex-[0_0_40%] py-10 lg:border-t lg:border-white">
              <div className="flex justify-center lg:max-w-100">
                <a
                  href="#mission"
                  className="flex flex-col items-center gap-3 lg:max-w-100"
                >
                  <MouseIcon />
                  <Text semantic={false} size="small" className="uppercase">
                    Читайте ниже
                  </Text>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="z-10 relative flex justify-center px-6">
        <div className="w-full max-w-maxContainerWidth">
          <div className="flex flex-col gap-6 sm:px-10 py-18 lg:py-25 max-w-195 sm:border-l border-on-surface">
            <div className="flex flex-col gap-2 max-w-100">
              <Text id="mission" className="text-tertiary uppercase">
                вира это
              </Text>
              <Title ref={reval_0_Ref} className="text-on-surface" level={3}>
                Гибкие решения ― <b>прозрачный</b> результат
              </Title>
            </div>
            <Text ref={reval_0_Ref} className="text-on-surface">
              Создаем безопасные, функциональные пространства, от
              проектирования до результата. Гибко реализуем проекты любой
              сложности (жилые, коммерческие, промышленные), соблюдая нормы и
              стандарты. Используем собственную технику, материалы, экспертизу
              специалистов для оптимизации сроков и бюджета. Гарантируем
              прозрачность финансов, авторский надзор и работу без остановки
              деятельности предприятий. Ваши идеи — наши объекты,
              соответствующие времени и требованиям.
            </Text>
            <div ref={reval_0_Ref} className="w-36">
              <LinkButton url="/about">Подробнее</LinkButton>
            </div>
          </div>
          <div>
            <Image
              src="/stroitelstyo.png"
              width={1160}
              height={652}
              alt="stroitelstyo"
            />
          </div>
        </div>
      </section>
      <section
        className="relative flex justify-center px-6 mt-[-1px] border-t border-on-surface overflow-hidden
          after:left-0 after:top-0 after:absolute after:w-12 after:h-[3px]
          after:bg-on-surface after:animate-bleamX after:content-['']
        "
      >
        <div className="flex flex-col gap-20 w-full max-w-maxContainerWidth py-18 lg:pt-25 lg:pb-37">
          <div ref={reval_0_Ref} className="flex flex-col gap-2 max-w-100">
            <Text className="text-tertiary uppercase">
              Мы предоставляем следующие
            </Text>
            <Title className="text-on-surface" level={3}>
              Гарантии и <b>преимущества</b>
            </Title>
          </div>
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-12 
              *:lg:nth-[5n+1]:col-span-2 *:lg:nth-[5n+2]:col-span-2 *:lg:nth-[5n+3]:col-span-2
              *:lg:nth-[5n+4]:col-span-3 *:lg:nth-[5n+5]:col-span-3
            "
          >
            <ServicePreview
              ref={reval_0_Ref}
              title="Кровельные работы"
              url="/krovelnye-raboty"
            >
              Надежные кровельные работы под ключ: подбор материалов, монтаж,
              гидроизоляция, теплоизоляция, гарантия качества и строгих сроков.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Демонтаж зданий"
              url="/demontazh-zdanij"
            >
              Безопасный демонтаж зданий: инженерная подготовка, спецтехника,
              сортировка отходов, юридическое сопровождение, минимальные риски и
              сжатые сроки.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Отделочные работы"
              url="/otdelochnye-raboty"
            >
              Премиальные отделочные работы под ключ: дизайн, выравнивание,
              облицовка, декоративные покрытия, контроль качества, соблюдение
              сроков и бюджета.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Земленые работы"
              url="/zemlyanye-raboty"
            >
              Комплексные земляные работы: обследование грунта, разработка
              котлованов, вывоз, собственная техника, точные сроки и прозрачная
              смета.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Фасадные работы"
              url="/fasadnye-raboty"
            >
              Фасадные работы под ключ: утепление, облицовка, реставрация,
              современный дизайн, энергоэффективность, гарантия качества и
              соблюдения бюджета.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Устройства инженерных систем"
              url="/ustrojstvo-inzhenernykh-sistem"
            >
              Монтаж инженерных систем «под ключ» — электрика, отопление,
              вентиляция. Гарантия качества, сроков и профессионального подхода
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Монтаж металических конструкций"
              url="/montazh-metallicheskih-konstrukcij"
            >
              Профессиональный монтаж металлических конструкций: точные расчёты,
              собственные бригады, быстрая сборка, контроль качества и
              гарантийное сопровождение.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Монтаж промышленного оборудования"
              url="/montazh-promyshlennogo-oborudovaniya"
            >
              Профессиональный монтаж промышленного оборудования: инженерное
              планирование, точная установка, пусконаладка, минимальные простои,
              безопасность, полное гарантийное сопровождение.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Электромонтаж под ключ"
              url="/elektromontazh-pod-klyuch"
            >
              Профессиональный электромонтаж под ключ: проектирование, прокладка
              сетей, подключение оборудования, гарантируем безопасность,
              энергоэффективность и соблюдение строгих сроков.
            </ServicePreview>
            <ServicePreview
              ref={reval_0_Ref}
              title="Строительство"
              url="/stroitelstvo"
            >
              Комплексное строительство зданий под ключ: от проекта до ввода в
              эксплуатацию, соблюдая сроки, бюджет и качество.
            </ServicePreview>
          </div>
        </div>
      </section>
    </div>
  );
}
