import styled from "styled-components";

const HomeStyleContainer = styled.section`
    margin-top:2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    height: 100vh;
    color: white;
    font-family: ${(p) => p.theme.fonts.base};
    padding: 2.5rem;
    z-index: 0;
    
    img{
        border-radius:2rem;  
        filter: brightness(0.7);      
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    h1{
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

    span{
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

// Dashboard Layout
const DashboardGrid = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5rem;
    max-width: 1200px;
    margin: -9rem auto 6rem auto;
    padding: 0 2.5rem;
    color: white;
    font-family: ${(p) => p.theme.fonts.base};
    position: relative;
    z-index: 2;
`;

const MatchesSection = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const MatchesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
    gap:1rem;
    width: 100%;
    
    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
`;

const SectionTitle = styled.h2`
    font-size: 3rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    font-family: ${(p) => p.theme.fonts.base};
`;

const SectionSubtitle = styled.p`
    font-size: 1.5rem;
    color: #a3a3a3;
    margin-bottom: 2.5rem;
    font-family: ${(p) => p.theme.fonts.base};
`;

const TabContainer = styled.div`
    display: flex;
    gap: 1.2rem;
    margin-bottom: 2.5rem;
`;

const TabButton = styled.button`
    background-color: ${(props) => props.$active ? props.theme.colors.greenColor : '#201e1fff'};
    color: ${(props) => props.$active ? 'white' : 'white'};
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

const DateHeader = styled.h3`
    color: #a3a3a3;
    font-size: 1.3rem;
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

const MatchCard = styled.div`
    background-color: #1c1c1e;
    border-radius: 1.2rem;
    padding: 1.5rem 3rem;
    margin-bottom: 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: ${(props) => props.$isLive ? `2px solid ${props.theme.colors.purpleColor}` : '4px solid transparent'};
    transition: all 0.2s ease-in-out;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

    &:hover {
        transform: translateY(-2px);
        background-color: #242427;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.35);
    }
`;

const TeamName = styled.span`
    font-size: 1.8rem;
    font-weight: 600;
    width: 35%;
    text-align: ${(props) => props.$align || 'left'};
    color: #f3f4f6;
`;

const ScoreContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 30%;
`;

const LiveTag = styled.span`
    background-color: ${(props) => props.theme.colors.redColor};
    color: white;
    font-size: 0.9rem;
    font-weight: bold;
    padding: 0.2rem 0.8rem;
    border-radius: 0.5rem;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

const ScoreText = styled.span`
    font-size: 2.6rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: white;
`;

const TimeText = styled.span`
    font-size: 1.4rem;
    color: #a3a3a3;
    margin-bottom: 0.4rem;
    font-weight: 500;
`;

const VsText = styled.span`
    font-size: 1.2rem;
    color: #737373;
    font-weight: bold;
    text-transform: uppercase;
`;

const FavoriteButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: ${(props) => props.isFav ? props.theme.colors.redColor : '#52525b'};
    font-size: 2.2rem;
    padding: 0.5rem;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        color: ${(props) => props.theme.colors.redColor};
        transform: scale(1.2);
    }
`;
export {
    HomeStyleContainer,
    DashboardGrid,
    MatchesSection,
    MatchesGrid,
    SectionTitle,
    SectionSubtitle,
    TabContainer,
    TabButton,
    DateHeader,
    MatchCard,
    TeamName,
    ScoreContainer,
    LiveTag,
    ScoreText,
    TimeText,
    VsText,
    FavoriteButton
};