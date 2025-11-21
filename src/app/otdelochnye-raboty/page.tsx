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

function OtdelochnyeRabotyPage() {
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
                <BreadcrumbPage>Отделочные работы</BreadcrumbPage>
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
                <b>отделочные</b> работы любой сложности
              </Title>
            </div>
            <Text className="text-on-surface">
              Мы выполняем чистовую и черновую отделку на крупных объектах,
              включая офисы, загородные дома, магазины, производственные
              помещения. Цены на услуги всегда оговариваются индивидуально,
              общая стоимость будет просчитана специалистами заранее.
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
              src="/otdelochnye-raboty.png"
              alt="fefe"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                Вира: <b>профессиональные</b> черновые и чистовые работы
              </InfoCardTitle>
              <InfoCardText>
                Всегда точные расчёты, качественные материалы и контроль каждого
                этапа превращают ваш ремонт в идеально ровную и стильную
                реальность, с точным соблюдением сроков и бюджета.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              первоначальная
            </Text>
            <Title className="text-on-surface" level={3}>
              Подготовка и <b>оценка</b>
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Перед началом работ наши специалисты:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Осматривают помещения, замеряют площади и выявляют возможные
                  сложности (например, неровности стен или слабую
                  электропроводку).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Обсуждают с заказчиком все требования и финансовые
                  возможности. Иногда реставрация оказывается достаточной, но
                  при необходимости мы предложим капитальный ремонт или полную
                  перестройку под «ключ».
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
              <b>Черновые</b> работы
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              На этом этапе «Вира» создаёт прочную основу для будущей отделки.
              Среди основных видов работ:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Электромонтаж</b>: штробление стен, прокладка кабелей,
                  установка электрощита и монтажных коробок (выключатели и
                  розетки устанавливаются после финишной отделки).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Штукатурка и выравнивание</b>: нанесение штукатурки или
                  шпаклёвки на стены и потолки, а при необходимости — монтаж
                  гипсокартона на профиль.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Чёрновой пол</b>: заливка самовыравнивающимися растворами
                  для получения ровной поверхности.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Сантехника и отопление</b>: установка труб, фильтров,
                  коллекторов, монтаж радиаторов и металлопластиковых
                  коммуникаций в соответствии с проектом.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Все работы выполняются с жёстким контролем качества: проверяем
              герметичность трубопроводов, правильность развязки электрики и
              точность выравнивания поверхностей.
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
              реализуется
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Чистовая</b> отделка
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              После подготовки «Вира» занимается финишным оформлением интерьера.
              Мы выполняем:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Малярные работы</b> – грунтовка и покраска в несколько
                  слоёв для стойкого и ровного покрытия.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Декоративная отделка стен</b>: наносим фактурную
                  штукатурку, имитирующую камень или старую штукатурку, или
                  клеим обои (бумажные, флизелиновые, виниловые и другие).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Укладку напольного покрытия</b>: от практичного линолеума и
                  ковролина до более дорогого паркета и керамогранита. По
                  периметру устанавливаем плинтуса, скрывающие зазоры и
                  позволяющие спрятать провода.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Монтаж дверей</b>: выравниваем дверную коробку, заливаем
                  пустоты монтажной пеной, затем устанавливаем полотно и
                  фурнитуру.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Финишная отделка придаёт помещению законченный вид и учитывает все
              эстетические пожелания заказчика.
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
              вот
            </Text>
            <Title className="text-on-surface" level={3}>
              Почему <b>выбирают</b> «Виру»
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              После подготовки «Вира» занимается финишным оформлением интерьера.
              Мы выполняем:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Индивидуальный подход</b>: мы подбираем материалы и
                  технологии в соответствии с вашим бюджетом и стилевыми
                  предпочтениями.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Комплексность услуг</b>: от оценки состояния объекта до
                  полной сдачи «под ключ».
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Оптимальные сроки</b>: грамотная организация работ и
                  наличие собственной бригады специалистов позволяют быстро и
                  качественно выполнять проекты.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Высокое качество</b>: используем только проверенные
                  материалы и современное оборудование, проводим контроль на
                  каждом этапе.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Обратившись в «Виру», вы получите профессиональную отделку, где
              каждая деталь тщательно продумана и реализована с учётом ваших
              потребностей.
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

export default OtdelochnyeRabotyPage;
