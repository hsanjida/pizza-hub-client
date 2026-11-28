'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

export function Modal({ trigger, title, description, children, open, onOpenChange }) {
  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-black/65" />
      <Dialog.Content className="panel fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[min(92vw,510px)] -translate-x-1/2 -translate-y-1/2 overflow-auto">
        <Dialog.Title className="pr-8 text-2xl font-black">{title}</Dialog.Title>
        <Dialog.Description className="mt-2 mb-5 text-muted">{description}</Dialog.Description>
        <Dialog.Close className="absolute top-5 right-5" aria-label="Close"><X size={21} /></Dialog.Close>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
