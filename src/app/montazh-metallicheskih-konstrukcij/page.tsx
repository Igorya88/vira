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

function MntazhMetallicheskihKonstrukcijPage() {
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
                <BreadcrumbPage>
                  Монтаж металлических конструкций
                </BreadcrumbPage>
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
                <b>Монтаж</b> металлических конструкций
              </Title>
            </div>
            <Text className="text-on-surface">
              ООО «ВИРА» своими силами выполняет монтаж металлоконструкций любой
              сложности. Работы по монтажу ведутся квалифицированными
              специалистами.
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
              src="/montazh-metallicheskih-konstrukcij.png"
              alt="montazh metallicheskih konstrukcij"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                От идеи до ключа: надёжные <b>стальные</b> решения
              </InfoCardTitle>
              <InfoCardText>
                Специализируемся на возведении ангаров, торгово-развлекательных
                центров, автосалонов, промышленных зданий, производственных
                цехов и т.д. Используем сталь и профессиональный прокат:
                швеллеры, трубы, балки. Гарантия скорости, точности и
                долговечности. Реализуем проекты «под ключ» с индивидуальным
                подходом. Ваше доверие — наша безупречная работа!
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              Надёжный
            </Text>
            <Title className="text-on-surface" level={3}>
              Монтаж <b>металлоконструкций</b> от компании «Вира»
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы реализуем профессиональный монтаж металлоконструкций двумя
              методами:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Сварка</b> — для неразъемных, долговечных решений;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Болтовые</b> соединения — для гибких и мобильных
                  конструкций.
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
              применяем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Сварные</b> конструкции: прочность и надежность
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Компания «Вира» использует сварку, чтобы обеспечить:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Монолитность</b> — соединения без зазоров и деформаций;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Стойкость к нагрузкам</b> — идеально для промышленных
                  объектов;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Срок службы</b> — десятилетия без потери качества.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Наши сертифицированные сварщики работают с любыми типами металлов,
              гарантируя точность и соответствие ГОСТ.
            </Text>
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
              применяем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Болтовые</b> соединения: универсальность и скорость
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">«Вира» применяет:</Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Обычные болты</b> — для быстрого монтажа бюджетных
                  проектов;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Высокопрочные болты</b> — для мостов, крановых путей и
                  сложных инженерных систем.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">Преимущества для клиентов:</Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Возможность <b>демонтажа и повторной сборки</b> — например,
                  для временных сооружений;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Сокращение сроков</b> — готовые элементы монтируются в 2
                  раза быстрее;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Адаптивность</b> — легко внести изменения в конструкцию.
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
              Определяем
            </Text>
            <Title className="text-on-surface" level={3}>
              Какой метод выбрать?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Специалисты «Вира» подберут оптимальное решение, исходя из ваших
              задач:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Сварка</b> — для капитальных зданий, резервуаров, каркасов;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Болтовые крепления</b> — для ангаров, вышек, модульных
                  конструкций.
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
              с намм всегда
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Гарантия</b> качества
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Все работы выполняются с использованием профессионального
              оборудования и материалов от проверенных поставщиков. Мы
              предоставляем:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Техническую документацию;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Сертификаты на материалы;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Постгарантийное обслуживание.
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
    </div>
  );
}

export default MntazhMetallicheskihKonstrukcijPage;
