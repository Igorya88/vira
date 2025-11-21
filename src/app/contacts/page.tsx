'use client';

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
import LocationMap from './components/LocationMap';
import useScrollReval from '@/shared/hooks/use-scroll-reval';

function ContactsPage() {
  const reval_rel_0_Ref = useScrollReval({ relative: true });

  return (
    <div className="min-w-90">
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
                <BreadcrumbPage>Контакты</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </Section>
      <Section className="py-15 md:py-25">
        <Container>
          <div className="flex flex-col md:flex-row gap-6 md:justify-between">
            <div className="flex flex-col gap-4">
              <Text className="uppercase text-tertiary">Для консультации</Text>
              <div className="overflow-hidden">
                <Title
                  ref={reval_rel_0_Ref}
                  level={3}
                  className="text-on-surface font-bold relative-reval"
                >
                  Свяжитесь с нами
                </Title>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Text className="uppercase text-on-surface !font-bold">
                телефонный номер
              </Text>
              <Text className="text-secondary">+7 905 620 90 60</Text>
            </div>
            <div className="flex flex-col gap-2">
              <Text className="uppercase text-on-surface !font-bold">
                email
              </Text>
              <Text className="text-secondary">vira-novomoskovsk@mail.ru</Text>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="py-15 md:py-25 bg-container">
        <Container>
          <div className="flex flex-col gap-15">
            <div className="flex flex-col gap-4">
              <Text semantic={false} className="uppercase text-tertiary">
                всегда рады вас видеть
              </Text>
              <div className="overflow-hidden">
                <Title
                  ref={reval_rel_0_Ref}
                  level={3}
                  className="text-on-surface font-bold relative-reval"
                >
                  В нашем офисе
                </Title>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <LocationMap />
              <div className="flex flex-col gap-4 max-w-100">
                <Text className="uppercase text-on-surface !font-bold">
                  наш главный офис в г. новомосковск
                </Text>
                <Text className="text-secondary">
                  301651 Тульская область г. Новомосковск, ул. Транспортная 1-Я,
                  дом 48, офис 1
                </Text>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

export default ContactsPage;
