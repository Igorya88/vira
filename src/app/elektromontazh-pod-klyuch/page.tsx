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

function ElektromontazhPodKlyuchPage() {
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
                <BreadcrumbPage>Электромонтаж под ключ</BreadcrumbPage>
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
                <b>Электромонтаж</b> под ключ
              </Title>
            </div>
            <Text className="text-on-surface">
              Выполнять электротехнические работы должны только профессионалы,
              обладающие специальными сертификатами специалистами.
            </Text>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <InfoCard>
            <InfoCardImage
              width={600}
              height={400}
              src="/elektromontazh-pod-klyuch.png"
              alt="elektromontazh pod klyuch"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                нам под силу <b>Электромонтаж</b> любой сложности
              </InfoCardTitle>
              <InfoCardText>
                ООО ВИРА – компания, специализирующаяся на широком спектре
                услуг, от разработки проектов до выполнения монтажных работ по
                установке щитков и счетчиков и прокладке наружной и внутренней
                электропроводки по приемлемым ценам.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              нужно понимать что
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Электрика</b> – Зона Ответственности Профессионалов
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Электромонтажные работы – это не просто провода и розетки. Это
              основа безопасности вашего дома или бизнеса. Доверять их можно
              только сертифицированным специалистам, обладающим глубокими
              знаниями и строго соблюдающим нормы ПУЭ. &quot;ВИРА&quot; гарантирует: наши
              мастера имеют все необходимые допуски и сертификаты.
            </Text>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              ответим на вопрос
            </Text>
            <Title className="text-on-surface" level={3}>
              Почему «<b>ВИРА</b>» – Ваш Надежный Электромонтажник?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы предлагаем не просто услуги, а комплексное решение &quot;под ключ&quot; с
              гарантией результата:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Полный цикл работ</b>: От проекта до финального
                  пусконаладки.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Абсолютная безопасность</b>: Строжайшее соблюдение норм –
                  защита от коротких замыканий, возгораний, ударов током.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Профессионализм</b>: Подбор оптимальных материалов (кабель
                  правильного сечения, надежная защитная автоматика – УЗО,
                  автоматы).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Прозрачность</b>: Четкие сроки и детализированная смета
                  перед началом работ.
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
              Наши Услуги: От Проекта до Последней <b>Розетки</b>
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface !font-bold">
              Проектирование и Расчеты:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Разработка индивидуального проекта электроснабжения для нового
                  строительства, ремонта или модернизации (частные,
                  муниципальные, производственные объекты).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Точный расчет нагрузок, подбор оборудования и материалов.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface !font-bold">
              Монтаж Электропроводки Любой Сложности:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Скрытый монтаж</b>: В стенах, потолке, полу.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Открытый монтаж</b>: В кабель-каналах, коробах.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Наружная прокладка</b>: По фасадам, между зданиями.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Организация <b>отдельных силовых выводов</b> для мощной
                  техники (плиты, бойлеры, станки).
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface !font-bold">
              Установка Оборудования:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Монтаж и сборка <b>распределительных щитов (ЩО)</b>.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Установка <b>счетчиков электроэнергии</b>.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Монтаж <b>розеток, выключателей, автоматов, УЗО</b>.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Установка <b>осветительных приборов</b>: люстры, светильники,
                  бра, LED-ленты и т.д.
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
              Ценообразование: <b>Прозрачность</b> и Обоснованность
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Стоимость электромонтажа формируется индивидуально и зависит от:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Сложности проекта и объема работ.</b>
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Используемых материалов</b> (марка кабеля, тип
                  оборудования).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Особенностей объекта</b> (доступность, высота, материал
                  стен).
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              <b>
                Доверьте электрику профессионалам «ВИРА» – обеспечим безопасную
                и бесперебойную работу всех систем вашего объекта с официальной
                гарантией!
              </b>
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

export default ElektromontazhPodKlyuchPage;
