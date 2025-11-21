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

function StroitelstvoPage() {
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
                <BreadcrumbPage>Строительство</BreadcrumbPage>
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
                <b>Строительство</b> зданий и сооружений
              </Title>
            </div>
            <Text className="text-on-surface">
              Наша компания оказывает услуги по строительству зданий на всех
              этапах, забирая решение всех технических и бумажных вопросов на
              свои плечи.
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
              src="/stroitelstvo-zdanij-i-sooruzhenij.png"
              alt="stroitelstvo zdanij i sooruzhenij.png"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                <b>предоставляем</b> Полный цикл строительных услуг
              </InfoCardTitle>
              <InfoCardText>
                Материалы влияют на цену зданий. Мы адаптируем решения под ваш
                бюджет. Профессионально проложим все сети (трубы, кабели,
                вентиляцию) и оптимизируем планировку для удобства и
                эффективности.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              в полном объеме
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Профессиональный</b> подход к строительству зданий и сооружений
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Наша компания реализует полный комплекс строительно-монтажных
              работ — от проектирования до сдачи объекта в эксплуатацию. Мы
              гарантируем современные решения и соблюдение всех этапов
              строительного процесса.
            </Text>
            <Text className="text-on-surface">
              Фасад каждого здания является уникальным и на конечную сметную
              стоимость влияет множество факторов, таких как территориальное
              расположение объекта, архитектурные особенности, степень
              разрушения, сложности связанные с доступом к участку проведения
              работ, наличие инженерных систем на близлежащей территории
            </Text>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              гибкая
            </Text>
            <Title className="text-on-surface" level={3}>
              Команда <b>экспертов</b> с многолетним опытом
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              В основе нашей работы — коллектив профессионалов, каждый из
              которых специализируется на своем направлении. Более 10 лет мы:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Осуществляем строительство «под ключ»
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Выполняем функции генерального подрядчика
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Реализуем проекты реконструкции и возведения новых объектов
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
              реализуем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Широкий</b> спектр объектов
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы работаем с разными типами зданий:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Промышленные комплексы;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Коммерческие помещения;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Жилые дома и многоэтажные строения.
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
              предлагаем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Инновации</b> и выгодные условия для клиентов
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Благодаря развитию новых направлений и глубокому анализу рынка,
              мы:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Внедряем актуальные технологии;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Сотрудничаем с ведущими поставщиками и производителями;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Оптимизируем расходы, сохраняя качество.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Это позволяет нам предлагать конкурентные цены и браться за
              объекты любой сложности. Ваш проект будет реализован с
              максимальной эффективностью и в установленные сроки!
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

export default StroitelstvoPage;
