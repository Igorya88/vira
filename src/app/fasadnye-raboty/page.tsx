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

function FasadnyeRaboty() {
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
                <BreadcrumbPage>Фасадные работы</BreadcrumbPage>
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
                <b>ФАСАДНЫЕ</b> РАБОТЫ
              </Title>
            </div>
            <Text className="text-on-surface">
              Персонал ООО &quot;ВИРА&quot; обладает всеми необходимыми допусками для
              проведения высотных и верхолазных работ.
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
              src="/fasadnye-raboty.png"
              alt="fasadnye raboty"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                Наши <b>инженеры</b> отлично понимают что
              </InfoCardTitle>
              <InfoCardText>
                Фасад – ключевой щит здания. Помимо эстетики, он оберегает
                конструкции от влаги, холода, разрушения и агрессивных сред.
                Состояние фасада напрямую определяет срок службы здания и
                внутренний микроклимат.
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              создаем
            </Text>
            <Title className="text-on-surface" level={3}>
              Ваш <b>Фасад</b> – Наша Экспертиза и Ответственность
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Фасад здания – это не просто его «лицо». Это сложный защитный
              барьер, ежедневно противостоящий агрессивным воздействиям:
              механическим повреждениям, перепадам температур, влаге,
              ультрафиолету, химическим и биологическим факторам. От его
              состояния напрямую зависит срок безаварийной эксплуатации всего
              здания и комфортный микроклимат внутри. Компания «ВИРА»
              профессионально заботится о сохранности и презентабельности ваших
              объектов.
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
              главная
            </Text>
            <Title className="text-on-surface" level={3}>
              Наша Сила – Профессионализм и Полный <b>Цикл Услуг</b>
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы – лицензированная строительная организация, выполняющая весь
              спектр фасадных работ «под ключ»:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Проектирование и разработка технических решений.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Согласование и получение всей необходимой разрешительной
                  документации.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Качественные строительно-монтажные работы любой сложности.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Сервисное обслуживание и поддержка реализованных проектов.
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
              Обеспечиваем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Безопасность</b> и Доступ – Наш приоритет
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Весь персонал ООО «ВИРА» обладает официальными допусками к высотным и верхолазным работам.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Мы используем <b>специализированное оборудование</b> и строго соблюдаем все нормы безопасности.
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
              Гарантируем
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Индивидуальный</b> Подход к Каждому Объекту
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Понимаем, что каждый фасад уникален. На итоговую стоимость работ влияет комплекс факторов:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Архитектурная сложность и степень износа фасада.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Особенности расположения объекта и доступ к нему.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Наличие инженерных коммуникаций в зоне работ.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Выбранные материалы и технологии.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">
              Доверьте фасад вашего здания профессионалам «ВИРА» – обеспечим его красоту, целостность и долгий срок службы!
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

export default FasadnyeRaboty;
