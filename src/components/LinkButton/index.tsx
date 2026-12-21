import type { AnchorHTMLAttributes } from 'react';
import styles from './style.module.scss';

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement>;

const LinkButton = ({ children, className, ...props }: LinkButtonProps) => {
  return (
    <a {...props} className={className ? `${styles.button} ${className}` : styles.button}>
      {children}
    </a>
  );
};

export default LinkButton;
