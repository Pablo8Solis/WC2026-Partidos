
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
    
`;

const StylesSectionContainer = styled.section`
    display: flex;
    padding: 2rem;
    width: 100%;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 10;
`;

const ListContainer = styled.ul`
    display: flex;
    gap: 10px;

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
`;


export { HeaderContainer, ListContainer, ListItem, LogoContainer, StylesSectionContainer };