"use client";

import { useEffect } from "react";
import { socket } from "@/lib/socket";

type UseSocketProps<T> = {
  listenerName: string;
  setter: (value: T) => void;
};

export function useSocket<T>({ listenerName, setter }: UseSocketProps<T>) {
  useEffect(() => {
    const handler = (data: T) => {
      setter(data);
    };

    socket.on(listenerName, handler);

    return () => {
      socket.off(listenerName, handler);
    };
  }, [listenerName, setter]);

  return socket;
}
