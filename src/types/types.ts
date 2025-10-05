type useSocketProps<T> = {
  listenerName: string;
  setter: (data: T) => void;
};
