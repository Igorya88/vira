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

function DemontazhZdanijPage() {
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
                <BreadcrumbPage>Демонтаж зданий</BreadcrumbPage>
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
                вира
              </Text>
              <Title className="text-on-surface" level={3}>
                Ваш надежный партнер в <b>демонтаже зданий</b> — от ветхих
                конструкций до промышленных гигантов
              </Title>
            </div>
            <Text className="text-on-surface">
              Демонтаж — это не просто разрушение. Это ювелирная работа, где
              <b>безопасность, точность</b> и <b>юридическая чистота</b> важнее
              скорости. Компания «Вира» превращает сложный процесс в
              предсказуемый результат, беря на себя 100% ответственности. Вот
              почему нам доверяют:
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
              src="/demontazh.png"
              alt="fefe"
            />
            <InfoCardDescriptionContent>
              <InfoCardTitle>
                <b>Экспертный</b> промышленный демонтаж
              </InfoCardTitle>
              <InfoCardText>
                Мы гарантируем контролируемый разбор любых зданий и конструкций
                с применением высокоточной техники (экскаваторы-разрушители,
                алмазная резка). Наш приоритет — ваша безопасность, минимизация
                воздействия на окружение и максимальная переработка материалов
                (до 90%+). Соблюдаем все нормы, обеспечиваем чистоту и порядок
                на площадке
              </InfoCardText>
            </InfoCardDescriptionContent>
          </InfoCard>
        </Container>
      </Section>
      <Section className="py-15 border-t border-on-surface">
        <Container>
          <div className="flex flex-col gap-4 max-w-162">
            <Text semantic={false} className="uppercase text-tertiary">
              гарантируем что
            </Text>
            <Title className="text-on-surface" level={3}>
              <b>Безопасность</b> — не просто слово, а наш стандарт
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              При сносе зданий (даже частичном) один неверный шаг грозит
              катастрофой. Поэтому мы работаем только с профессионалами:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Специалисты с допусками СРО</b> — высотники, взрывники,
                  инженеры по расчетам конструкций;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Ежедневные инструктажи</b> по ТБ и экологическим нормам;
                  конструкций.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Система мониторинга рисков</b> — датчики вибрации, контроль
                  пылеобразования, ограждение зоны работ.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <div className="pl-6 border-l border-on-surface">
              <Text className="text-on-surface">
                *Пример: При демонтаже аварийной 5-этажки в центре города мы
                использовали алмазную резку и кран-манипулятор, избежав
                повреждения соседних зданий. Заказчик сэкономил 1,2 млн ₽ на
                компенсациях.*
              </Text>
            </div>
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
              Полный цикл «<b>под ключ</b>» — техника, документы, чистая
              площадка
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Наш автопарк — 50+ единиц спецтехники:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  Экскаваторы-разрушители с гидроножницами для дробления бетона;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Низкорамные тралы для перевозки негабарита;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  Вакуумные подметальные машины для финальной уборки.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">Что входит в услугу:</Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Демонтаж</b> — стен, перекрытий, фундаментов, коммуникаций.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Сортировка отходов</b> — металл, бетон, древесина — для
                  переработки.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Утилизация по ФККО</b> — с выдачей паспортов отходов.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Восстановление территории</b> — выравнивание грунта,
                  озеленение.
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Юридическое сопровождение</b> — согласование снос в МЧС,
                  Ростехнадзоре, администрации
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
              разберемся
            </Text>
            <Title className="text-on-surface" level={3}>
              Почему стоимость демонтажа у «Вира» — это <b>инвестиция</b>, а не
              расход?
            </Title>
          </div>
          <div className="flex flex-col gap-6 max-w-200">
            <Text className="text-on-surface">
              Цена формируется индивидуально, но всегда прозрачна. Наш инженер
              бесплатно выезжает на объект, чтобы оценить:
            </Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>Сложность конструкций</b> (железобетонные плиты vs.
                  кирпичная кладка);
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Наличие опасных факторов</b> (асбест, остатки
                  химреагентов);
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Логистику</b> — удаленность от полигона, возможность
                  подъезда техники.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <Text className="text-on-surface">Что снижает ваши затраты:</Text>
            <InfoBlock>
              <InfoBlockContent>
                <InfoBlockContentItem>
                  <b>У нас собственная техника</b> — нет наценок арендаторов;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Переработка 70% отходов</b> — экономия на утилизации;
                </InfoBlockContentItem>
                <InfoBlockContentItem>
                  <b>Комплексный подход</b> — не нужно платить юристам и
                  экологам отдельно.
                </InfoBlockContentItem>
              </InfoBlockContent>
            </InfoBlock>
            <div className="pl-6 border-l border-on-surface">
              <Text className="text-on-surface">
                Для завода в Подольске мы предложили поэтапный снос цехов с
                параллельной сортировкой металлолома. Клиент заработал 800 000 ₽
                на сдаче металла и сократил бюджет демонтажа на 40%.
              </Text>
            </div>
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

export default DemontazhZdanijPage;
