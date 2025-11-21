'use client'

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
import Title from '@/shared/components/title';
import Text from '@/shared/components/text';
import useScrollReval from '@/shared/hooks/use-scroll-reval';
import ServicesPreview from './components/services-preview';

function ServicesPage() {
  const reval_rel_0_Ref = useScrollReval({relative: true});
  const reval_rel_1_Ref = useScrollReval({delay: 100, relative: true});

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
                <BreadcrumbPage>Наши услуги</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </Section>
      <Section className="py-25">
        <Container>
          <div className="flex flex-col lg:flex-row justify-between gap-4">
            <div className="flex flex-col gap-4">
              <Text className="uppercase text-tertiary" semantic={false}>
                Наши
              </Text>
              <Title ref={reval_rel_0_Ref} className="font-bold text-on-surface relative-reval" level={3}>
                Услуги
              </Title>
            </div>
            <div className="sm:border-l sm:border-on-surface overflow-hidden">
              <div ref={reval_rel_1_Ref}
                   className="flex flex-col gap-4 max-w-174 sm:pl-6 relative-reval">
                <Text className="text-on-surface">
                  Наша строительная компания реализует любые проекты &quot;
                  <b>под ключ</b>&quot;.
                </Text>
                <Text className="text-on-surface">
                  Мы специализируемся на полном цикле работ: проектирование и
                  согласование, возведение жилых и коммерческих зданий,
                  промышленных объектов и инженерных сооружений, капитальный
                  ремонт и реконструкция, все виды инженерных сетей (электрика,
                  сантехника, вентиляция, отопление), а также благоустройство
                  территорий и комплексная внутренняя отделка. Наши силы и
                  компетенции охватывают весь спектр строительных задач любой
                  сложности.
                </Text>
                <Text className="text-on-surface">
                  <b>Узнайте подробнее переходя по интересующим разделам ниже</b>:
                </Text>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="!p-0">
        <ServicesPreview />
      </Section>
    </div>
  );
}

export default ServicesPage;
