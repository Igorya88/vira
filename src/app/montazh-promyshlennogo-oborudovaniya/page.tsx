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
  InfoBlockTitle,
  InfoBlockContent,
  InfoBlockContentItem,
} from '@/shared/components/list';
import LinkButton from '@/shared/components/link-button';

function MontazhPromyshlennogoOborudovaniyaPage() {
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
                  Монтаж промышленного оборудования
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
                <b>Монтаж</b> промышленного оборудования
              </Title>
            </div>
            <Text className="text-on-surface">
              Предоставляем полный комплекс услуг по монтажу, транспортировке и
              пусконаладке оборудования химической и нефтеперерабатывающей
              промышленности.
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
              src="/montazh-promyshlennogo-oborudovaniya.png"
              alt="montazh promyshlennogo oborudovaniya"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                <b>Профессионализм</b> без компромиссов — ваша выгода!
              </InfoCardTitle>
              <InfoCardText>
                Гарантируем монтаж по ГОСТ, полный цикл услуг: демонтаж,
                доставка, установка. Соблюдаем сроки, исключаем переплаты —
                работаем без посредников. Ваш проект реализуют бригады с опытом
                от 10 лет. Наша ответственность — ваш надежный результат!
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
                предлагаем решения компании
              </Text>
              <Title className="text-on-surface" level={3}>
                «<b>Вира</b>»: Промышленный монтаж под ключ — один подрядчик,
                100% результат
              </Title>
            </div>
            <Text className="text-on-surface">
              Монтаж промышленного оборудования — многоэтапный процесс,
              требующий слаженной работы инженеров, монтажников и логистов. Как
              компания полного цикла, «Вира» берет на себя все этапы — от
              демонтажа старых конструкций до ввода объекта в эксплуатацию,
              гарантируя клиентам единого ответственного подрядчика и отсутствие
              посредников.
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
              <b>Этапы</b> работ, которые «Вира» выполняет самостоятельно:
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы реализуем профессиональный монтаж металлоконструкций следующим
              методом:
            </Text>
            <InfoBlock>
              <InfoBlockTitle>1. Проектирование и подготовка</InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Анализ технической документации, разработка ППР с учетом ГОСТ,
                  СНиП и особенностей объекта.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Согласование нюансов с заказчиком, поставщиками и
                  контролирующими органами.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Помощь в выборе оборудования: подбор моделей, оптимизирующих
                  бюджет и сроки.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>2. Логистика и контроль качества</InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Организация доставки негабаритных грузов спецтранспортом.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Проверка оборудования на соответствие спецификациям:
                  целостность, комплектация, сертификаты.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>3. Строительно-монтажные работы</InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Подготовка площадки: заливка фундамента, прокладка временных
                  коммуникаций.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Установка оборудования с применением кранов, домкратов и
                  систем стабилизации.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Подключение к инженерным сетям: электричество, вентиляция,
                  водоснабжение.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>4. Пусконаладка и сопровождение</InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Тестирование оборудования, обучение персонала заказчика.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Оформление разрешительной документации и гарантийных
                  обязательств.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Постгарантийное обслуживание и ремонт.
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
              продемонстрируем
            </Text>
            <Title className="text-on-surface" level={3}>
              Пример <b>комплексного</b> подхода:
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Для монтажа 15-тонного станка в цеху с ограниченным пространством
              «Вира»:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Разработала 3D-модель для точной планировки;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Изготовили усиленные крепления в собственной мастерской;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Провели ночной монтаж, чтобы не останавливать производство.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Итог: объект сдан на 7 дней раньше срока, экономия заказчика — 420
              000 руб.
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
          <div className="flex flex-col gap-4 max-w-192">
            <Text semantic={false} className="uppercase text-tertiary">
              как итог
            </Text>
            <Title className="text-on-surface" level={3}>
              «<b>Вира</b>» — это:
            </Title>
          </div>
          <div className="pl-6 max-w-200 border-l border-on-surface">
            <Text className="text-on-surface">
              «Единственный подрядчик, который закрывает все задачи:
              проектирует, строит, монтирует и гарантирует результат. Вам не
              нужно искать десятки исполнителей — мы делаем всё сами, с
              гарантией качества в договоре».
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

export default MontazhPromyshlennogoOborudovaniyaPage;
