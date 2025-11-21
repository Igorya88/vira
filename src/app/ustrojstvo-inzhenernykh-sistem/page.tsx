import Header from '@/shared/components/header';
import Section from '@/shared/components/section';
import Container from '@/shared/components/container';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/breadcrumb';
import Text from '@/shared/components/text';
import Title from '@/shared/components/title';
import {
  InfoCard,
  InfoCardDescriptionContent,
  InfoCardImage,
  InfoCardText,
  InfoCardTitle,
} from '@/shared/components/info-card';
import {
  InfoBlock,
  InfoBlockContent,
  InfoBlockContentItem,
} from '@/shared/components/list';
import LinkButton from '@/shared/components/link-button';

function UstrojstvoInzhenernykhSistemPage() {
  return (
    <div>
      <Header />
      <Section className="py-4 bg-container">
        <Container>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Вира</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Устройства инженерных систем</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </Section>
      <Section className="py-25">
        <Container>
          <div className="flex flex-col gap-6 max-w-192">
            <div className="flex flex-col gap-4">
              <Text semantic={false} className="uppercase text-tertiary">
                Реализуем
              </Text>
              <Title className="text-on-surface" level={3}>
                Монтаж <b>инженерных систем</b> – всех видов
              </Title>
            </div>
            <Text className="text-on-surface">
              Мы выполняем полный спектр операций, проводим монтаж и ремонт
              инженерных систем всех видов − электрических, слаботочных,
              вентиляционных, отопительных и т. д.
            </Text>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <InfoCard>
            <InfoCardImage
              width={533}
              height={400}
              src="/montazh-inzhenernyh-sistem.png"
              alt="montazh inzhenernyh sistem"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                &quot;<b>ВИРА</b>&quot; прямо заявляет о своей экспертизе
              </InfoCardTitle>
              <InfoCardText>
                Вы можете доверить нам выполнение задач любого уровня сложности.
                Большой опыт работы, сформированный штат мастеров, наличие
                современного оборудования и приспособлений − гарантия успешной
                реализации проекта.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-6 max-w-192">
            <div className="flex flex-col gap-4">
              <Text semantic={false} className="uppercase text-tertiary">
                инженерные системы это
              </Text>
              <Title className="text-on-surface" level={3}>
                Жизненные Артерии Вашего <b>Здания</b>
              </Title>
            </div>
            <Text className="text-on-surface">
              Эффективная эксплуатация любого современного объекта – от квартиры
              до промышленного комплекса – невозможна без слаженной работы
              инженерных систем. Это &quot;кровеносные сосуды&quot; здания, обеспечивающие
              тепло, свет, воду, свежий воздух и безопасность. &quot;ВИРА&quot; реализует
              полный спектр работ по монтажу и ремонту всех видов инженерных
              сетей.
            </Text>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-192">
            <Text semantic={false} className="uppercase text-tertiary">
              рассмотрим
            </Text>
            <Title className="text-on-surface" level={3}>
              Наш Профессиональный <b>Охват</b>:
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы выполняем проекты любой сложности по следующим направлениям:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Электроснабжение</b>: От внутренней разводки до
                  вводно-распределительных устройств.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Отопление и Водоснабжение</b>: Монтаж котельных,
                  радиаторов, трубопроводов, сантехнического оборудования.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Вентиляция и Кондиционирование</b>: От бытовых систем до
                  сложной промышленной вентиляции.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Слаботочные Системы</b>: Структурированные кабельные сети
                  (СКС), видеонаблюдение, СКУД, пожарная и охранная
                  сигнализация, интернет.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
          </div>
          <div className="flex justify-end">
            <div className="w-60">
              <LinkButton url="/contacts">Рассчитать стоимость</LinkButton>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-192">
            <Text semantic={false} className="uppercase text-tertiary">
              рассмотрим
            </Text>
            <Title className="text-on-surface" level={3}>
              Наш Подход к <b>Монтажу</b>: Четкость и Этапность
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Каждый проект монтажа инженерных сетей реализуется по отработанной
              схеме:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Анализ и Планирование</b>: Детальное изучение объекта,
                  проекта, специфики задач.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Подготовка Трасс</b>: Прокладка каналов, штробление, монтаж
                  крепежных систем для будущих сетей.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Монтаж Оборудования и Коммуникаций</b>: Установка щитов,
                  котлов, вентиляционных установок, прокладка кабелей, труб,
                  воздуховодов.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Пусконаладка и Сдача</b>: Комплексное тестирование системы,
                  пробный пуск, настройка, инструктаж заказчика.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
          </div>
          <div className="flex justify-end">
            <div className="w-60">
              <LinkButton url="/contacts">Рассчитать стоимость</LinkButton>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-192">
            <Text semantic={false} className="uppercase text-tertiary">
              Проводим
            </Text>
            <Title className="text-on-surface" level={3}>
              Оперативный <b>Ремонт</b>: Восстановление Комфорта и Безопасности
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Нарушения в работе систем (износ, аварии, ошибки эксплуатации)
              требуют немедленного реагирования. &quot;ВИРА&quot; оперативно диагностирует
              проблему и проводит квалифицированный ремонт инженерных систем
              любой сложности. Мы знаем, как быстро вернуть вашему объекту
              работоспособность и комфорт.
            </Text>
          </div>
          <div className="flex justify-end">
            <div className="w-60">
              <LinkButton url="/contacts">Рассчитать стоимость</LinkButton>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

export default UstrojstvoInzhenernykhSistemPage;
