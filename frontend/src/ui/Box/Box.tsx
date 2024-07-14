import { forwardRef } from 'react';

import styles from './Box.module.css';

interface Props extends React.PropsWithChildren {
  align?: 'start' | 'center' | 'end' | 'stretch';
  background?: 'primary' | 'secondary';
  border?: 'all';
  direction?: 'row' | 'column';
  gap?: 'sm' | 'md' | 'lg';
  justify?: 'start' | 'center' | 'between';
  pad?: 'sm' | 'md' | 'lg';
}

export const Box = forwardRef<HTMLDivElement, Props>(
  (
    {
      align = 'start',
      background = 'primary',
      border,
      children,
      direction = 'column',
      gap,
      justify = 'start',
      pad,
      ...restProps
    }: Props,

    ref
  ) => {
    const className = [
      styles.box,
      styles[`background-${background}`],
      border && styles[`border-${border}`],
      pad && styles[`pad-${pad}`],
      gap && styles[`gap-${gap}`],
      align && styles[`align-${align}`],
      justify && styles[`justify-${justify}`],
      styles[`direction-${direction}`],
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={className} ref={ref} {...restProps}>
        {children}
      </div>
    );
  }
);

Box.displayName = 'Box';
