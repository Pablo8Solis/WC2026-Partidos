import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavoriteMatch } from '../../redux/favoritesSlice';
import { useGetMatchesQuery } from '../../redux/apiSlice';

import {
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
} from "./styles";

const Home = () => {
    const [activeTab, setActiveTab] = useState('todos'); // 'todos', 'live', 'upcoming'

    const dispatch = useDispatch();

    // Select favorites from Redux store
    const favorites = useSelector((state) => state.favorites.matches);

    // Fetch data using RTK Query
    const { data: matchesResponse, isLoading: isLoadingMatches } = useGetMatchesQuery();

    const matches = (matchesResponse?.matches || []).map(match => {
        const dateObj = new Date(match.utcDate);

        // 1. Formatear la fecha en español para la cabecera (ej: "viernes, 19 de junio")
        const dateStr = dateObj.toLocaleDateString('en-US', {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });

        const scoreStr = match.status === 'TIMED'
            ? 'VS'
            : `${match.score?.fullTime?.home ?? 0} - ${match.score?.fullTime?.away ?? 0}`;
        const timeStr = match.status === 'IN_PLAY' || match.status === 'PAUSED'
            ? "EN VIVO"
            : dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        return {
            id: match.id,
            date: dateStr.toUpperCase(), // Lo pasamos a mayúsculas para agruparlo
            team1: match.homeTeam.name,
            team1Crest: match.homeTeam.crest, // <-- Escudo del equipo local
            team2: match.awayTeam.name,
            team2Crest: match.awayTeam.crest, // <-- Escudo del equipo visitante
            score: scoreStr,
            time: timeStr,
            isLive: match.status === 'IN_PLAY' || match.status === 'PAUSED',
            isUpcoming: match.status === 'TIMED'
        };
    });



    const handleToggleFavorite = (id) => {
        dispatch(toggleFavoriteMatch(id));
    };

    // Filter matches
    const filteredMatches = matches.filter(match => {
        if (activeTab === 'live') return match.isLive;
        if (activeTab === 'upcoming') return match.isUpcoming;
        return true;
    });

    // Group by Date
    const groupedMatches = filteredMatches.reduce((groups, match) => {
        if (!groups[match.date]) {
            groups[match.date] = [];
        }
        groups[match.date].push(match);
        return groups;
    }, {});

    console.log("Partidos de la API:", matches);


    return (
        <section>
            <HomeStyleContainer>
                <img src="/assets/img/estadioMonterrey.avif" alt="Icon" />
                <h1>
                    Fifa World Cup 2026 <br /> <span>Matches</span>
                </h1>
            </HomeStyleContainer>

            <DashboardGrid>
                {/* Left Side: Match Feed */}
                <MatchesSection>
                    <SectionTitle>Partidos de la Copa Del Mundo 2026</SectionTitle>
                    <SectionSubtitle>Sigue todos los resultados</SectionSubtitle>

                    <TabContainer>
                        <TabButton
                            active={activeTab === 'todos'}
                            onClick={() => setActiveTab('todos')}
                        >
                            Todos
                        </TabButton>
                        <TabButton
                            active={activeTab === 'live'}
                            onClick={() => setActiveTab('live')}
                        >
                            En vivo
                        </TabButton>
                        <TabButton
                            active={activeTab === 'upcoming'}
                            onClick={() => setActiveTab('upcoming')}
                        >
                            Próximos
                        </TabButton>
                    </TabContainer>

                    {Object.keys(groupedMatches).length > 0 ? (
                        Object.keys(groupedMatches).map(date => (
                            <div key={date}>
                                <DateHeader>{date}</DateHeader>
                                <MatchesGrid>
                                    {groupedMatches[date].map(match => (
                                        <MatchCard key={match.id} isLive={match.isLive}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', width: '35%' }}>
                                                {match.team1Crest && <img src={match.team1Crest} alt="" style={{ width: '3.5rem', height: '2.5rem', objectFit: 'contain', borderRadius: '0.4rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />}
                                                <TeamName align="left" style={{ width: 'auto' }}>{match.team1}</TeamName>
                                            </div>

                                            <ScoreContainer>
                                                {match.isLive ? (
                                                    <>
                                                        <LiveTag>{match.time}</LiveTag>
                                                        <ScoreText>{match.score}</ScoreText>
                                                    </>
                                                ) : (
                                                    <>
                                                        <TimeText>{match.time}</TimeText>
                                                        <VsText>{match.score}</VsText>
                                                    </>
                                                )}
                                            </ScoreContainer>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', width: '35%', justifyContent: 'flex-end' }}>
                                                <TeamName align="right" style={{ width: 'auto' }}>{match.team2}</TeamName>
                                                {match.team2Crest && <img src={match.team2Crest} alt="" style={{ width: '3.5rem', height: '2.5rem', objectFit: 'contain', borderRadius: '0.4rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />}
                                            </div>


                                        </MatchCard>
                                    ))}
                                </MatchesGrid>
                            </div>
                        ))
                    ) : (
                        <DateHeader style={{ textAlign: 'center', marginTop: '4rem' }}>
                            No hay partidos en esta categoría.
                        </DateHeader>
                    )}
                </MatchesSection>


            </DashboardGrid>
        </section>
    );
}

export default Home;    