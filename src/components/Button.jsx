import { forwardRef } from 'react';

const Button = forwardRef(function Button({ variant = 'primary', children, ...props }, ref) {
  return (
    <button ref={ref} className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
});

export default Button;
