import React from 'react';
import { Fade, type FadeProps } from 'react-awesome-reveal';

// We can extend FadeProps to allow passing any of its props directly.
// We also make `children` a required prop.
interface AnimatedSectionProps extends Omit<FadeProps, 'children'> {
  children: React.ReactNode;
}

/**
 * A wrapper around `react-awesome-reveal's` Fade component with some sensible defaults.
 * Fades in content from the bottom when it enters the viewport.
 * Any prop from the `Fade` component can be overridden.
 */
export const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, ...rest }) => {
  return (
    <Fade triggerOnce direction="up" {...rest}>
      {children}
    </Fade>
  );
};
