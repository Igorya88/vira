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
import useScrollReval from '@/shared/hooks/use-scroll-reval';
import HeavyEquipmentPreview from './components/heavy-equipment-preview';
import { data } from './data';

function SpectekhnikaPage() {
  const reval_rel_0_Ref = useScrollReval({relative: true});
  const reval_rel_1_Ref = useScrollReval({delay: 100, relative: true});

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
                <BreadcrumbPage>Спецтехника</BreadcrumbPage>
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
                у нас
              </Text>
              <Title ref={reval_rel_0_Ref} className="text-on-surface relative-reval" level={3}>
                Собственный парк <b>спецтехники</b>
              </Title>
            </div>
            <div className="overflow-hidden">
              <Text ref={reval_rel_1_Ref} className="text-on-surface relative-reval">
                Наша техника – это гарантия оперативности, качества и
                эффективности выполнения самых сложных строительных и
                сопутствующих задач. Мы тщательно подбираем и поддерживаем
                машины в отличном техническом состоянии, чтобы обеспечить наших
                клиентов надежным инструментом для реализации их идей.
              </Text>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="pb-15">
        <Container>
          <div
            className="flex flex-wrap md:*:w-[50%] *:border-secondary/35
              *:border-t md:*:even:border-l *:nth-1:border-t-[0] md:*:nth-2:border-t-[0]
            "
          >
            {data.map(({ id, title, imageSrc, description }) => (
              <HeavyEquipmentPreview
                key={id}
                title={title}
                imageSrc={imageSrc}
                description={description}
              />
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}

export default SpectekhnikaPage;
