export type TControllableStateParams<T> = {
  /** Передан — значением управляет родитель */
  value?: T;
  /** Начальное значение, если родитель не управляет */
  defaultValue: T;
  onChange?: (value: T) => void;
};
