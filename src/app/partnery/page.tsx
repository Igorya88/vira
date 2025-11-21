'use client';

import { Check } from 'lucide-react';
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
import useScrollReval from '@/shared/hooks/use-scroll-reval';
import { partners } from './data';

function PartneryPage() {
  const reval_rel_0_Ref = useScrollReval({ relative: true });
  const reval_rel_1_Ref = useScrollReval({ delay: 100, relative: true });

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
                <BreadcrumbPage>Партнеры</BreadcrumbPage>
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
                Мы
              </Text>
              <div className="overflow-hidden">
                <Title
                  ref={reval_rel_0_Ref}
                  className="text-on-surface relative-reval"
                  level={3}
                >
                  Успешно выполняем работы на протяжении более чем <b>10 лет</b>
                </Title>
              </div>
            </div>
            <div className="overflow-hidden">
              <Text ref={reval_rel_1_Ref} className="text-on-surface relative-reval">
                Компания наладила контакты и успешно сотрудничает с
                организациями различных форм собственности, среди них:
              </Text>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="pb-25">
        <Container>
          <ul className="flex flex-col gap-2">
            {partners.map(({ id, text }) => (
              <li key={id} className="flex gap-2">
                <Check
                  className="text-tertiary"
                  size={24}
                  absoluteStrokeWidth
                />
                <Text className="text-secondary !font-bold">{text}</Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </div>
  );
}

export default PartneryPage;
