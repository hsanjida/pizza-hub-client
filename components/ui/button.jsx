import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));
const variants = cva('button', { variants: { variant: { primary: '', outline: 'button-outline', ghost: 'button-ghost', danger: 'button-danger' }, size: { default: '', small: 'button-small' } } });
export function Button({ className, variant, size, type = 'button', ...props }) {
  return <button type={type} className={cn(variants({ variant, size }), className)} {...props} />;
}
