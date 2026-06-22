import styled from "styled-components";

const TeamsStyleContainer = styled.section`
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

const StandingsSection = styled.div`
    display: flex;
    flex-direction: column;
    padding: 3rem;

    @media (max-width: 768px) {
        padding: 2rem 1.5rem;
    }
`;

const GroupsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2.5rem;
    width: 100%;
    margin-top: 1.5rem;

    @media (max-width: 768px) {
        gap: 1.5rem;
    }
`;

const GroupCard = styled.div`
    background-color: transparent;
    border-radius: 1.2rem;
    padding: 2rem;
    transition: all 0.2s ease-in-out;

    &:hover {
        transform: translateY(-2px);
    }

    @media (max-width: 480px) {
        padding: 1.5rem;
    }
`;

const GroupHeader = styled.h3`
    font-size: 1.8rem;
    font-weight: bold;
    color: white;
    margin-bottom: 1.5rem;
    padding-bottom: 0.8rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.purpleColor};
    font-family: ${(p) => p.theme.fonts.base};
`;

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 1rem;
    background-color: transparent;
`;

const TableHead = styled.thead`
    border-bottom: 1px solid #27272a;
`;

const Th = styled.th`
    text-align: ${(props) => props.align || 'left'};
    padding: 1rem 0.6rem;
    color: #a1a1aa;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

const Tr = styled.tr`
    background-color: ${(props) => props.$highlight ? 'rgba(86, 188, 166, 0.08)' : props.$isThird ? 'rgba(255, 128, 0, 0.05)' : 'transparent'};
    border-bottom: 1px solid #27272a;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: ${(props) => props.$highlight ? 'rgba(86, 188, 166, 0.15)' : props.$isThird ? 'rgba(255, 128, 0, 0.12)' : 'rgba(39, 39, 42, 0.5)'};
    }
`;

const Td = styled.td`
    padding: 1rem 0.6rem;
    font-size: 1.3rem;
    font-weight: ${(props) => props.$bold ? '700' : '500'};
    text-align: ${(props) => props.align || 'left'};
    color: ${(props) => props.$highlight ? props.theme.colors.greenColor : props.$isThird ? props.theme.colors.orangeColor : '#f4f4f5'};
`;

const TeamCell = styled.div`
    display: flex;
    align-items: center;
    gap: 0.8rem;
`;

const RankNumber = styled.span`
    color: ${(props) => props.$highlight ? props.theme.colors.greenColor : props.$isThird ? props.theme.colors.orangeColor : '#71717a'};
    font-weight: 700;
    font-size: 1.3rem;
    width: 1.5rem;
    text-align: center;
`;

const LegendContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2rem;
    margin-top: 2rem;
    padding-left: 0.5rem;
    padding-top: 1.5rem;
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
    background-color: ${(props) => props.theme.colors.orangeColor};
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

// Favorites Section Styles
const FavoritesSection = styled.div`
    display: flex;
    flex-direction: column;
    padding: 3rem;

    @media (max-width: 768px) {
        padding: 2rem 1.5rem;
    }
`;

const FavoritesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
`;

const FavoriteTeamCard = styled.div`
    background-color: transparent;
    border-radius: 1rem;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all 0.2s ease-in-out;

    &:hover {
        transform: translateY(-2px);
    }
`;

const FavTeamInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 1.2rem;
`;

const FavTeamName = styled.span`
    font-size: 1.5rem;
    font-weight: 600;
    color: #f4f4f5;
`;

const EmptyFavoritesText = styled.p`
    font-size: 1.4rem;
    color: #71717a;
    margin-top: 1rem;
`;

const TableWrapper = styled.div`
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
`;

export {
    TeamsStyleContainer,
    DashboardGrid,
    SectionTitle,
    SectionSubtitle,
    StandingsSection,
    GroupsGrid,
    GroupCard,
    GroupHeader,
    Table,
    TableHead,
    Th,
    Tr,
    Td,
    TeamCell,
    RankNumber,
    LegendContainer,
    LegendItem,
    LegendDot,
    LegendDot2,
    LegendText,
    FavoriteButton,
    FavoritesSection,
    FavoritesGrid,
    FavoriteTeamCard,
    FavTeamInfo,
    FavTeamName,
    EmptyFavoritesText,
    TableWrapper
};
