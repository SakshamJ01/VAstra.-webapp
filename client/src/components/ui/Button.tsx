import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'dark' | 'light' | 'outline' };
type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; variant?: 'dark' | 'light' | 'outline' };

export function Button({ children, variant = 'dark', className = '', ...props }: ButtonProps) {
  return <button className={`button button-${variant} ${className}`.trim()} {...props}>{children}</button>;
}

export function ButtonLink({ children, variant = 'dark', className = '', ...props }: ButtonLinkProps) {
  return <a className={`button button-${variant} ${className}`.trim()} {...props}>{children}</a>;
}
