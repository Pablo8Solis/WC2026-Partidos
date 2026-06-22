
import styled from 'styled-components';

const HeaderContainer = styled.header`
    display: flex;
    height: 60px;
    padding: 0 20px;
    justify-content: space-between;
    align-items: center;
    background-color: #1d1d1f;
    width: 50%;
    border-radius: 1rem;
    
    @media (max-width: 1024px) {
        width: 80%;
    }
    @media (max-width: 768px) {
        width: 95%;
        padding: 0 15px;
    }
    @media (max-width: 480px) {
        width: 100%;
        border-radius: 0.8rem;
    }
`;

const StylesSectionContainer = styled.section`
    display: flex;
    padding: 2rem;
    width: 100%;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 10;

    @media (max-width: 768px) {
        padding: 1.5rem 1rem;
    }
`;

const ListContainer = styled.ul`
    display: flex;
    gap: 15px;

    @media (max-width: 480px) {
        gap: 10px;
    }
`;

const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;

    p{
    font-family: ${({ theme }) => theme.fonts.base};
    font-weight: bold;
    color: white;
    text-transform: uppercase;
    }
`;

const ListItem = styled.li`
    list-style: none;
    font-family: ${({ theme }) => theme.fonts.base};
    color: white;
    text-transform: uppercase;
    font-size: 1.4rem;

    @media (max-width: 480px) {
        font-size: 1.2rem;
    }
`;


export { HeaderContainer, ListContainer, ListItem, LogoContainer, StylesSectionContainer };