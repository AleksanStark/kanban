"use client";

import { useDroppable } from "@dnd-kit/core";
import React from "react";

type DroppableProps = {
  id: string;
  children: React.ReactNode;
};

export default function Droppable({ id, children }: DroppableProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`flex  flex-col w-full h-[305px] mb-4 bg-[#161c22] rounded-md transition-colors ${
        isOver ? "border-2 border-green-500" : "border border-gray-500"
      }`}
    >
      {children}
    </div>
  );
}
