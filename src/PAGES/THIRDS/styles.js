import styled from "styled-components";

const ThirdsStyleContainer = styled.section`
    margin-top: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    height: 100vh;
    color: white;
    font-family: ${(p) => p.theme.fonts.base};
    padding: 2.5rem;
    z-index: 0;
    
    img {
        border-radius: 2rem;  
        filter: brightness(0.7);
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    h1 {
        font-size: 8rem;
        text-transform: uppercase;
        font-family: ${(props) => props.theme.fonts.title};
        font-weight: bold;
        z-index: 1;
        position: relative;
        transform: translateY(-47rem);
        text-align: start;
        width: 95%;
    }

    span {
        color: ${({ theme }) => theme.colors.greenColor};
    }

    @media (max-width: 1024px) {
        height: 60vh;
        h1 {
            font-size: 5rem;
            transform: translateY(-28rem);
        }
    }

    @media (max-width: 768px) {
        height: 45vh;
        padding: 1.5rem;
        h1 {
            font-size: 3.5rem;
            transform: translateY(-18rem);
            width: 100%;
        }
    }

    @media (max-width: 480px) {
        height: 35vh;
        h1 {
            font-size: 2.6rem;
            transform: translateY(-13rem);
        }
    }
`;

const DashboardGrid = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4rem;
    max-width: 1200px;
    margin: -9rem auto 6rem auto;
    padding: 0 2.5rem;
    color: white;
    font-family: ${(p) => p.theme.fonts.base};
    position: relative;
    z-index: 2;

    @media (max-width: 768px) {
        margin-top: -4rem;
        padding: 0 1.5rem;
        gap: 2.5rem;
    }
`;

const SectionTitle = styled.h2`
    font-size: 3rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    font-family: ${(p) => p.theme.fonts.base};

    @media (max-width: 480px) {
        font-size: 2.2rem;
    }
`;

const SectionSubtitle = styled.p`
    font-size: 1.5rem;
    color: #a3a3a3;
    margin-bottom: 2.5rem;
    font-family: ${(p) => p.theme.fonts.base};

    @media (max-width: 480px) {
        font-size: 1.3rem;
        margin-bottom: 1.5rem;
    }
`;

const ThirdsSection = styled.div`
    display: flex;
    flex-direction: column;
    padding: 3rem;

    @media (max-width: 768px) {
        padding: 2rem 1.5rem;
    }
`;

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 2rem;
    background-color: transparent;
`;

const TableHead = styled.thead`
    border-bottom: 1px solid #3f3f46;
`;

const Th = styled.th`
    text-align: ${(props) => props.align || 'left'};
    padding: 1.6rem 1.4rem;
    color: #a1a1aa;
    font-size: 1.2rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;

    @media (max-width: 768px) {
        padding: 1.2rem 0.8rem;
    }
`;

const Tr = styled.tr`
    background-color: ${(props) => props.$highlight ? 'rgba(86, 188, 166, 0.08)' : props.$isEliminated ? 'rgba(234, 57, 75, 0.04)' : 'transparent'};
    border-bottom: 1px solid #27272a;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: ${(props) => props.$highlight ? 'rgba(86, 188, 166, 0.15)' : props.$isEliminated ? 'rgba(234, 57, 75, 0.1)' : '#27272a'};
    }
`;

const Td = styled.td`
    padding: 1.6rem 1.4rem;
    font-size: 1.4rem;
    font-weight: ${(props) => props.$bold ? '700' : '500'};
    text-align: ${(props) => props.align || 'left'};
    color: ${(props) => props.$highlight ? props.theme.colors.greenColor : props.$isEliminated ? '#a1a1aa' : '#f4f4f5'};

    @media (max-width: 768px) {
        padding: 1.2rem 0.8rem;
        font-size: 1.3rem;
    }
`;

const TeamCell = styled.div`
    display: flex;
    align-items: center;
    gap: 1.2rem;
`;

const RankNumber = styled.span`
    color: ${(props) => props.$highlight ? props.theme.colors.greenColor : props.$isEliminated ? '#71717a' : '#a1a1aa'};
    font-weight: 700;
    font-size: 1.4rem;
    width: 2rem;
    text-align: center;
`;

const GroupBadge = styled.span`
    background-color: #27272a;
    color: #a1a1aa;
    font-size: 1.1rem;
    font-weight: bold;
    padding: 0.3rem 0.8rem;
    border-radius: 0.5rem;
    text-transform: uppercase;
`;

const LegendContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2rem;
    margin-top: 1.5rem;
    padding-left: 0.5rem;
`;

const LegendItem = styled.div`
    display: flex;
    align-items: center;
    gap: 0.8rem;
`;

const LegendDot = styled.span`
    width: 1.2rem;
    height: 1.2rem;
    background-color: ${(props) => props.theme.colors.greenColor};
    border-radius: 50%;
    display: inline-block;
`;

const LegendDot2 = styled.span`
    width: 1.2rem;
    height: 1.2rem;
    background-color: ${(props) => props.theme.colors.redColor};
    border-radius: 50%;
    display: inline-block;
`;

const LegendText = styled.span`
    color: #a1a1aa;
    font-size: 1.3rem;
    font-weight: 500;
`;

const FavoriteButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: ${(props) => props.$isFav ? props.theme.colors.redColor : '#52525b'};
    font-size: 1.8rem;
    padding: 0.2rem;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        color: ${(props) => props.theme.colors.redColor};
        transform: scale(1.25);
    }
`;

const TableWrapper = styled.div`
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
`;

export {
    ThirdsStyleContainer,
    DashboardGrid,
    SectionTitle,
    SectionSubtitle,
    ThirdsSection,
    Table,
    TableHead,
    Th,
    Tr,
    Td,
    TeamCell,
    RankNumber,
    GroupBadge,
    LegendContainer,
    LegendItem,
    LegendDot,
    LegendDot2,
    LegendText,
    FavoriteButton,
    TableWrapper
};
