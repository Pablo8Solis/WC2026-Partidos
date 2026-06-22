import React from 'react';
import styled from 'styled-components';

const StyledButton = styled.button`
    background-color: ${(props) => props.$active ? props.theme.colors.greenColor : '#201e1fff'};
    color: white;
    border: ${(props) => props.$active ? `2px solid ${props.theme.colors.greenColor}` : '2px solid #27272a'};
    padding: 0.8rem 1.8rem;
    border-radius: 1rem;
    cursor: pointer;
    font-size: 1.4rem;
    font-weight: 600;
    transition: all 0.2s ease-in-out;
    font-family: ${(p) => p.theme.fonts.base};

    &:hover {
        background-color: ${(props) => props.$active ? '#04585bff' : '#27272a'};
        transform: scale(1.03);
    }
`;

const Button = ({ children, active, onClick, ...props }) => {
    return (
        <StyledButton $active={active} onClick={onClick} {...props}>
            {children}
        </StyledButton>
    );
};

export default Button;
