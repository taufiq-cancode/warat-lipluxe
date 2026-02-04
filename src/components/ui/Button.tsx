import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={twMerge(
                    clsx(
                        'inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wider',
                        {
                            'bg-primary-500 text-white hover:bg-primary-600': variant === 'primary',
                            'bg-secondary text-white hover:bg-secondary-light': variant === 'secondary',
                            'border border-secondary text-secondary hover:bg-secondary hover:text-white': variant === 'outline',
                            'text-secondary hover:bg-primary-50': variant === 'ghost',

                            'h-11 px-5 text-xs': size === 'sm',
                            'h-14 p-3 text-sm': size === 'md',
                            'h-16 px-12 text-base font-bold': size === 'lg',
                        },
                        className
                    )
                )}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';

export default Button;
