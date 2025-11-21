'use client';

import Header from '@/shared/components/header';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/breadcrumb';
import Title from '@/shared/components/title';
import Text from '@/shared/components/text';
import {
  InfoCard,
  InfoCardDescriptionContent,
  InfoCardImage,
  InfoCardText,
  InfoCardTitle,
} from '@/shared/components/info-card';
import useScrollReval from '@/shared/hooks/use-scroll-reval';

function AboutPage() {
  const reval_rel_0_Ref = useScrollReval({ relative: true });
  const reval_rel_1_Ref = useScrollReval({ delay: 100, relative: true });

  return (
    <div className="min-w-90">
      <Header intent="base" />
      <section className="flex justify-center px-6 bg-container">
        <div className="py-4 w-full max-w-maxContainerWidth">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Вира</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Кем мы являемся</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>
      <section className="flex justify-center px-6">
        <div className="flex w-full max-w-maxContainerWidth py-25">
          <div className="flex flex-col gap-6 max-w-192">
            <div>
              <Text semantic={false} className="uppercase text-tertiary">
                о нас
              </Text>
              <div className="overflow-hidden">
                <Title
                  ref={reval_rel_0_Ref}
                  className="text-on-surface relative-reval"
                  level={3}
                >
                  Кем мы <b>являемся</b>
                </Title>
              </div>
            </div>
            <div className="overflow-hidden">
              <Text ref={reval_rel_1_Ref} className="text-on-surface relative-reval">
                Проектно-строительная компания &quot;ВИРА&quot; - это
                комплексный подход к решению широкого спектра задач.
                Деятельность сертифицирована, участник профильной СРО, выступает
                как генеральный подрядчик и субподрядчик при выполнении
                капитального строительства, реконструкции, ремонта, работает с
                мало-, многоэтажными зданиями, коммерческими, жилыми,
                общественными, промышленными объектами.
              </Text>
            </div>
          </div>
        </div>
      </section>
      <section className="flex justify-center px-6">
        <div className="flex flex-col gap-6 lg:gap-0 w-full max-w-maxContainerWidth">
          <InfoCard>
            <InfoCardImage
              width={640}
              height={400}
              src="/organizaciya-stroitelstva.png"
              alt="organizaciya stroitelstva"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                Организация <b>строительства</b>
              </InfoCardTitle>
              <InfoCardText>
                Выполняется с соблюдением норм безопасности, с гарантией
                соблюдения согласованных сроков. Возможна разработка проекта
                организации работ, контроль его выполнения. При реконструкции,
                капитальном ремонте, отделочных или монтажных работах на
                коммерческих, административных, общественных объектах возможно
                их проведение без прекращения деятельности предприятия.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
          <InfoCard>
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                Техническая <b>оснащенность</b>
              </InfoCardTitle>
              <InfoCardText>
                Используем собственную спецтехнику, оборудование, инструменты
                для выполнения измерений, изысканий, контроля качества. Это
                экономит время, снижает затраты.
              </InfoCardText>
            </InfoCardDescriptionContent>
            <InfoCardImage
              width={695}
              height={400}
              src="/tekhnicheskaya-osnashchennost.png"
              alt="tekhnicheskaya osnashchennost"
            />
          </InfoCard>
          <InfoCard>
            <InfoCardImage
              width={600}
              height={400}
              src="/podbor-materialov.png"
              alt="podbor-materialov"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                Подбор <b>материалов</b>
              </InfoCardTitle>
              <InfoCardText>
                При проектировании ООО &quot;ВИРА&quot; точно определяет
                требования к используемым строительным, отделочным материалам,
                возможен их подбор, организация снабжения для стройплощадки.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </div>
      </section>
      <section className="relative flex justify-center px-6 text-white bg-[url('/engineers.png')] bg-cover bg-fixed">
        <div className="absolute w-full h-full left-0 top-0 bg-sky-950/80" />
        <div className="z-10 flex flex-col w-full max-w-maxContainerWidth py-36">
          <div className="flex flex-col gap-6 max-w-192">
            <div>
              <Text semantic={false}>о качестве</Text>
              <Title level={3}>
                <b>Наши</b> специалисты
              </Title>
            </div>
            <Text>
              В штате компании — инженеры-проектировщики, специалисты по
              электромонтажу, устройству инженерных систем, коммуникаций,
              выполнению кровельных, фундаментных, монтажных и других работ.
              Квалификация наших сотрудников гарантирует качественную реализацию
              проекта.
            </Text>
          </div>
        </div>
      </section>
      <section className="flex justify-center px-6 pb-37">
        <div className="flex flex-col md:flex-row w-full gap-10 max-w-maxContainerWidth text-on-surface">
          <div className="flex flex-col gap-3 pt-8 md:py-14">
            <Title level={3}>
              <b>Соблюдение</b> норм, стандартов, <b>законодательства</b>
            </Title>
            <Text>
              ООО &quot;ВИРА&quot; гарантирует соблюдение общих строительных
              норм, специальных стандартов, действующих для отдельных объектов
              (промышленных зданий, медучреждений, жилых домов).
            </Text>
          </div>
          <div className="flex flex-col gap-3 md:py-14 md:border-b md:border-r md:border-on-surface">
            <Title level={3}>
              <b>Прозрачные</b> финансовые условия.
            </Title>
            <Text>
              Сметная документация разрабатывается при проектировании или заказе
              услуг. Она содержит актуальные цены на услуги, материалы,
              оборудование и не изменяется при реализации проекта.
            </Text>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
