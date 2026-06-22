import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider } from 'styled-components';
import theme from '../../theme';
import Button from './Button';

describe('Button Component', () => {
    const renderButton = (props) => {
        return render(
            <ThemeProvider theme={theme}>
                <Button {...props} />
            </ThemeProvider>
        );
    };

    test('renders children text correctly', () => {
        renderButton({ children: 'Click Me' });
        const buttonElement = screen.getByRole('button', { name: /Click Me/i });
        expect(buttonElement).toBeInTheDocument();
    });

    test('calls onClick handler when clicked', () => {
        const handleClick = jest.fn();
        renderButton({ children: 'Click Me', onClick: handleClick });
        const buttonElement = screen.getByRole('button', { name: /Click Me/i });
        
        fireEvent.click(buttonElement);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('renders with active state styles', () => {
        renderButton({ children: 'Active Button', active: true });
        const buttonElement = screen.getByRole('button', { name: /Active Button/i });
        expect(buttonElement).toBeInTheDocument();
    });
});
