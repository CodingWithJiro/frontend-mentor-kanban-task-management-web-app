'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { createPortal } from 'react-dom';

interface ModalPortalProps {
  children: ReactNode;
}

export default function ModalPortal({ children }: ModalPortalProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const setPortalContainer = (element: HTMLDivElement | null) => {
    if (element) setContainer(document.body);
  };
  return (
    <>
      <div ref={setPortalContainer} className="fixed" aria-hidden="true" />
      {container && createPortal(children, container)}
    </>
  );
}
