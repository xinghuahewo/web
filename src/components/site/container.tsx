import type { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  wide?: boolean;
};

export function Container({ children, wide = false }: ContainerProps) {
  return <div className={wide ? 'site-container site-container-wide' : 'site-container'}>{children}</div>;
}
