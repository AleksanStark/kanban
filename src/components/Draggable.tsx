"use client";
import { useDraggable } from "@dnd-kit/core";
import React, { ReactNode, cloneElement, isValidElement } from "react";

export default function Draggable({
  children,
  id,
}: {
  children: ReactNode;
  id: string;
}) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  // Если у детей есть элемент с data-drag-handle, то вешаем listeners только на него
  const enhancedChildren = isValidElement(children)
    ? cloneElement(children as any, {
        ref: setNodeRef,
        style: { ...(children as any).props.style, ...style },
        children: React.Children.map(
          (children as any).props.children,
          (child: any) => {
            if (
              isValidElement(child) &&
              (child.props as any)["data-drag-handle"]
            ) {
              return cloneElement(child, { ...listeners, ...attributes });
            }
            return child;
          }
        ),
      })
    : children;

  return <>{enhancedChildren}</>;
}
