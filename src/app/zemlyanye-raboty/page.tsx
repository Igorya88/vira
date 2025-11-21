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

function ZemlyanyeRabotyPage() {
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
                <BreadcrumbPage>Земляные работы</BreadcrumbPage>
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
                <b>Земляные Работы</b> от Компании «ВИРА»: Надежность и
                Эффективность на Вашем Объекте
              </Title>
            </div>
            <Text className="text-on-surface">
              Земляные работы – это фундаментальный этап любого строительства,
              благоустройства территории или ландшафтного проекта. От их
              качества и своевременности зависит успех всего мероприятия.
              Компания ООО «ВИРА» предлагает полный комплекс профессиональных
              земляных работ, выполняя задачи любой сложности и масштаба.
            </Text>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <InfoCard>
            <InfoCardImage
              width={606}
              height={400}
              src="/zemlyanye-raboty.png"
              alt="zemlyanye raboty"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                <b>комплексное</b> выполнение земляных работ
              </InfoCardTitle>
              <InfoCardText>
                ООО «ВИРА» выполняет комплекс земляных работ любой сложности.
                Подбираем оптимальную спецтехнику: экскаваторы, грейдеры,
                бульдозеры, скреперы. Реализуем крупные проекты в сжатые сроки
                качественно.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              рассмотрим
            </Text>
            <Title className="text-on-surface" level={3}>
              Наши Возможности: <b>Техника и Масштаб</b>
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы осознаем, что правильный выбор техники – залог эффективности.
              Поэтому для решения ваших задач «ВИРА» использует современный парк
              специализированной техники:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Экскаваторы различной мощности и модификаций
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Грейдеры для точной планировки
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Бульдозеры для перемещения грунта
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Скреперы для эффективной разработки и транспортировки
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Наличие мощной техники позволяет нам:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Выполнять проекты любого объема</b>: от небольших
                  котлованов до масштабных промышленных объектов.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Соблюдать сжатые сроки</b>: оперативная мобилизация
                  ресурсов на объект.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Гарантировать качество</b>: профессиональное выполнение
                  всех этапов работ.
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
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              рассмотрим
            </Text>
            <Title className="text-on-surface" level={3}>
              Что Входит в <b>Комплекс</b> Земляных Работ?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Наши услуги охватывают все необходимые этапы подготовки
              территории:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Подготовка строительных площадок к основным работам.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Устройство котлованов под фундаменты зданий и сооружений.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Прокладка траншей и каналов для коммуникаций.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Точная зачистка дна земляных сооружений.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Укрепление откосов и стенок выемок.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Возведение насыпей и планировка рельефа.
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
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              вот
            </Text>
            <Title className="text-on-surface" level={3}>
              Почему Выбирают «<b>ВИРУ</b>» для Земляных Работ?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Сотрудничая с нами, вы получаете не просто услугу, а надежного
              партнера и ряд существенных преимуществ:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Гарантия Качества</b>: Строгий контроль на всех этапах
                  выполнения работ.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Надёжный Партнер</b>: Ответственный подход и выполнение
                  взятых обязательств.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Четкое Соблюдение Сроков</b>: Пунктуальность – наш принцип.
                  Мы ценим ваше время.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Комфортная Стоимость</b>: Оптимальное соотношение цены и
                  качества услуг. Мы предлагаем гибкие условия.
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
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              оценим
            </Text>
            <Title className="text-on-surface" level={3}>
              Стоимость Земляных Работ
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Цена на земляные работы формируется индивидуально и зависит от:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>Объема работ;</InfoBlockContentItem>
                <InfoBlockContentItem>
                  Сложности и специфики задачи;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Требуемых сроков выполнения.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              <b>Важное преимущество «ВИРЫ»</b>: Наш собственный значительный парк
              спецтехники позволяет при необходимости оперативно увеличивать
              количество машин на объекте. Это дает нам возможность <b>значительно
              ускорить реализацию проекта</b> без потери качества, что часто
              является ключевым фактором для наших клиентов.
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

export default ZemlyanyeRabotyPage;
