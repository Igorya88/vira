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
  InfoBlockTitle,
} from '@/shared/components/list';
import LinkButton from '@/shared/components/link-button';

function KrovelnyeRabotyPage() {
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
                <BreadcrumbPage>Кровельные работы</BreadcrumbPage>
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
                <b>Кровельные</b> работы
              </Title>
            </div>
            <Text className="text-on-surface">
              Кровля, как один из главных элементов конструкции, вносит
              значительный вклад в продолжительность эксплуатации дома.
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
              src="/krovelnye-raboty.png"
              alt="fefe"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                &quot;<b>ВИРА</b>&quot; прямо заявляет о своей экспертизе
              </InfoCardTitle>
              <InfoCardText>
                Правильная кровля – это знание технологий и материалов. &quot;ВИРА&quot; –
                специалисты, которым стоит доверить работу. Выполним безупречно,
                быстро и с гарантией – для вашего спокойствия.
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
                важно понимать что
              </Text>
              <Title className="text-on-surface" level={3}>
                <b>Кровля</b>: Фундамент Долголетия Вашего Дома
              </Title>
            </div>
            <Text className="text-on-surface">
              Кровля – это не просто верхний слой здания. Это сложная инженерная
              система, главный защитник вашего дома от стихий. От ее качества
              напрямую зависит срок службы всего строения, безопасность и
              комфорт проживания. Монтаж или ремонт кровли требуют глубоких
              знаний технологий и материалов – доверяйте только проверенным
              специалистам.
            </Text>
          </div>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-192">
            <Text semantic={false} className="uppercase text-tertiary">
              ответим на вопрос
            </Text>
            <Title className="text-on-surface" level={3}>
              Почему клиенты выбирают «<b>ВИРУ</b>» для кровли?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Наша команда – это гарантия качества и спокойствия:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Гарантия на работы</b>: Каждый проект завершается
                  подписанием договора с четкими гарантийными обязательствами.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Профессионализм</b>: Мастера с опытом и доскональным
                  знанием всех нюансов кровельных технологий.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Оперативность</b>: Четкая организация процесса позволяет
                  выполнять работы в согласованные сроки без ущерба качеству.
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
              <b>Наш подход</b>: Этапы создания надежной кровли
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Мы не просто кладем материал – мы создаем комплексную защитную
              систему. Наша работа включает:
            </Text>
            <InfoBlock>
              <InfoBlockTitle>Проектирование и подготовка:</InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Выбор оптимальной конструкции крыши и стропильной системы.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Точный расчет материалов (металлочерепица, утеплитель,
                  мембраны, доборы).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Антисептическая обработка древесины.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>
                Надежное основание – залог прочности. После детальных
                расчетов мы приступаем к созданию силового каркаса:
              </InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Установка мауэрлата – опорного бруса по периметру стен.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Монтаж стропильной системы – &quot;скелета&quot; вашей крыши.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Устройство обрешетки/контробрешетки – основы для фиксации
                  кровельного покрытия.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>
                Монтаж &quot;Кровельного пирога&quot; – многослойной защиты:
              </InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Пароизоляция: Препятствует проникновению влаги изнутри дома в
                  утеплитель.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Утеплитель: Обеспечивает теплоизоляцию и энергоэффективность.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Гидро-ветрозащитная мембрана: Защищает от внешней влаги и
                  ветра, позволяет пару выходить.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Вентиляционные зазоры: Критически важны для удаления
                  конденсата и долговечности конструкции.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <InfoBlock>
              <InfoBlockTitle>
                Финальный этап – функциональность и эстетика. На подготовленное
                основание монтируем:
              </InfoBlockTitle>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Мансардные окна (если предусмотрено проектом) для освещения и
                  вентиляции.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Листы металлочерепицы и все необходимые доборные элементы
                  (коньки, ендовы, карнизные планки и т.д.).
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Водосточную систему для организованного отвода осадков.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Софиты для подшивки карнизных свесов, обеспечивающие
                  вентиляцию подкровельного пространства и эстетичный вид.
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
              разберемся
            </Text>
            <Title className="text-on-surface" level={3}>
              Что формирует <b>стоимость</b> кровельных работ?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Цена – всегда индивидуальна и прозрачна. Помимо площади крыши, ключевое влияние оказывают:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Архитектурная сложность</b>: Количество скатов, изломов, башенок, наличие мансардных окон.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Высота и доступность объекта</b>: Требует ли работа специального оборудования или альпинистских методов?
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Состояние основания</b>: Необходимость ремонта или усиления существующей стропильной системы?
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Объем материалов</b>: Сложные формы увеличивают расход металлочерепицы и доборов.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Климатический фактор</b>: Учитываем особенности региона при выборе материалов и технологий.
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

export default KrovelnyeRabotyPage;
