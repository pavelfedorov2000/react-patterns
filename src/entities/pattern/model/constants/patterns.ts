import type { TPatternGroupId } from '../types';

type TPatternInfo = {
  /** Совпадает с именем папки в src/patterns */
  slug: string;
  group: TPatternGroupId;
  title: string;
  description: string;
};

export const PATTERNS = [
  {
    slug: 'custom-hooks',
    group: 'logic',
    title: 'Custom Hooks',
    description: 'Логика с состоянием и эффектами выносится в функцию useSomething.',
  },
  {
    slug: 'render-props',
    group: 'logic',
    title: 'Render Props',
    description: 'Компонент отдаёт данные через функцию, а разметку решает родитель.',
  },
  {
    slug: 'hoc',
    group: 'logic',
    title: 'Higher-Order Component',
    description: 'Функция принимает компонент и возвращает его с новым поведением.',
  },
  {
    slug: 'compound-components',
    group: 'composition',
    title: 'Compound Components',
    description: 'Части одного компонента делят общее состояние через контекст.',
  },
  {
    slug: 'slots',
    group: 'composition',
    title: 'Slots',
    description: 'Меняющиеся части разметки передаются пропсами ReactNode.',
  },
  {
    slug: 'polymorphic-component',
    group: 'composition',
    title: 'Polymorphic Component',
    description: 'Тег корневого элемента задаётся снаружи через проп as.',
  },
  {
    slug: 'as-child',
    group: 'composition',
    title: 'asChild',
    description: 'Компонент отдаёт свои пропсы и поведение дочернему элементу.',
  },
  {
    slug: 'controlled-uncontrolled',
    group: 'state',
    title: 'Controlled / Uncontrolled',
    description: 'Значение хранит либо родитель, либо сам компонент.',
  },
  {
    slug: 'state-reducer',
    group: 'state',
    title: 'State Reducer',
    description: 'Снаружи можно изменить правила, по которым меняется состояние.',
  },
  {
    slug: 'provider',
    group: 'state',
    title: 'Provider',
    description: 'Данные доступны всему поддереву без передачи через каждый уровень.',
  },
  {
    slug: 'lifting-state-up',
    group: 'state',
    title: 'Lifting State Up',
    description: 'Общее состояние соседей хранит их ближайший общий родитель.',
  },
  {
    slug: 'headless-components',
    group: 'architecture',
    title: 'Headless Components',
    description: 'Логика и доступность отдельно, разметка и стили ваши.',
  },
  {
    slug: 'container-presentational',
    group: 'architecture',
    title: 'Container / Presentational',
    description: 'Один компонент получает данные, другой только показывает их.',
  },
  {
    slug: 'error-boundary-suspense',
    group: 'architecture',
    title: 'Error Boundary + Suspense',
    description: 'Загрузку и ошибки обрабатывает обёртка, а не сам компонент.',
  },
] as const satisfies readonly TPatternInfo[];
