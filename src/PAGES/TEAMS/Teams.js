import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavoriteTeam } from '../../redux/favoritesSlice';
import { useGetStandingsQuery } from '../../redux/apiSlice';

import {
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
} from "./styles";

const Teams = () => {
    const dispatch = useDispatch();

    // Select favorite teams from Redux store
    const favoriteTeams = useSelector((state) => state.favorites.teams);

    // Fetch standings data using RTK Query
    const { data: standingsResponse, isLoading } = useGetStandingsQuery();

    // Build a map of team names to crest URLs from the loaded data for the favorites section
    const crestsMap = {};
    if (standingsResponse?.standings) {
        standingsResponse.standings.forEach(groupObj => {
            groupObj.table.forEach(row => {
                crestsMap[row.team.name] = row.team.crest;
            });
        });
    }

    // Process and format standings
    const formattedStandings = standingsResponse?.standings?.reduce((acc, groupObj) => {
        const groupName = groupObj.group.replace('Group ', 'Grupo ');

        acc[groupName] = groupObj.table.map(row => ({
            rank: row.position,
            team: row.team.name,
            crest: row.team.crest,
            pj: row.playedGames,
            dg: row.goalDifference > 0 ? `+${row.goalDifference}` : String(row.goalDifference),
            pts: row.points,
            highlight: row.position === 1 || row.position === 2, // Clasificados
            thirdPlace: row.position === 3 // Tercer lugar
        }));
        return acc;
    }, {}) || {};

    const handleToggleFavorite = (teamName) => {
        dispatch(toggleFavoriteTeam(teamName));
    };

    // Sort group keys alphabetically (e.g. Grupo A, Grupo B ... Grupo L)
    const sortedGroups = Object.keys(formattedStandings).sort();

    return (
        <section>
            <TeamsStyleContainer>
                <img src="/assets/img/Portugal-Portraits-FIFA-World-Cup-2026.avif" alt="Teams Banner" />
                <h1>
                    Fifa World Cup 2026 <br /> <span>Teams & Standings</span>
                </h1>
            </TeamsStyleContainer>

            <DashboardGrid>
                {/* Favorites Section */}
                <FavoritesSection>
                    <SectionTitle>Mis selecciones Favoritas</SectionTitle>
                    {favoriteTeams.length > 0 ? (
                        <FavoritesGrid>
                            {favoriteTeams.map(teamName => (
                                <FavoriteTeamCard key={teamName}>
                                    <FavTeamInfo>
                                        {crestsMap[teamName] && (
                                            <img
                                                src={crestsMap[teamName]}
                                                alt=""
                                                style={{ width: '3.5rem', height: '2.4rem', objectFit: 'contain', borderRadius: '0.3rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
                                            />
                                        )}
                                        <FavTeamName>{teamName}</FavTeamName>
                                    </FavTeamInfo>
                                    <FavoriteButton
                                        $isFav={true}
                                        onClick={() => handleToggleFavorite(teamName)}
                                        aria-label="Quitar de favoritos"
                                    >
                                        ♥
                                    </FavoriteButton>
                                </FavoriteTeamCard>
                            ))}
                        </FavoritesGrid>
                    ) : (
                        <EmptyFavoritesText>
                            Aún no tienes equipos favoritos. ¡Haz clic en el corazón junto a cualquier equipo de la tabla para agregarlo!
                        </EmptyFavoritesText>
                    )}
                </FavoritesSection>

                {/* Standings Section */}
                <StandingsSection>
                    <SectionTitle>Tabla de Posiciones</SectionTitle>
                    <SectionSubtitle style={{ marginBottom: '2rem' }}>Consulta todos los grupos del mundial</SectionSubtitle>

                    {isLoading ? (
                        <EmptyFavoritesText>Cargando posiciones...</EmptyFavoritesText>
                    ) : (
                        <>
                            <GroupsGrid>
                                {sortedGroups.map(groupName => {
                                    const teams = formattedStandings[groupName] || [];
                                    return (
                                        <GroupCard key={groupName}>
                                            <GroupHeader>{groupName}</GroupHeader>
                                            <TableWrapper>
                                                <Table>
                                                    <TableHead>
                                                        <tr>
                                                            <Th style={{ width: '55%' }}>Equipo</Th>
                                                            <Th align="center">PJ</Th>
                                                            <Th align="center">DG</Th>
                                                            <Th align="center">PTS</Th>
                                                            <Th align="center" style={{ width: '15%' }}></Th>
                                                        </tr>
                                                    </TableHead>
                                                    <tbody>
                                                        {teams.map((row) => (
                                                            <Tr key={row.team} $highlight={row.highlight} $isThird={row.thirdPlace}>
                                                                <Td>
                                                                    <TeamCell>
                                                                        <RankNumber $highlight={row.highlight} $isThird={row.thirdPlace}>
                                                                            {row.rank}
                                                                        </RankNumber>
                                                                        {row.crest && (
                                                                            <img
                                                                                src={row.crest}
                                                                                alt=""
                                                                                style={{ width: '2.5rem', height: '1.8rem', objectFit: 'contain', borderRadius: '0.2rem', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
                                                                            />
                                                                        )}
                                                                        <span style={{ fontWeight: 'bold' }}>{row.team}</span>
                                                                    </TeamCell>
                                                                </Td>
                                                                <Td align="center">{row.pj}</Td>
                                                                <Td align="center" $highlight={row.highlight && row.dg.startsWith('+')} $isThird={row.thirdPlace && row.dg.startsWith('+')}>
                                                                    {row.dg}
                                                                </Td>
                                                                <Td align="center" $bold $highlight={row.highlight} $isThird={row.thirdPlace}>
                                                                    {row.pts}
                                                                </Td>
                                                                <Td align="center">
                                                                    <FavoriteButton
                                                                        $isFav={favoriteTeams.includes(row.team)}
                                                                        onClick={() => handleToggleFavorite(row.team)}
                                                                        aria-label="Añadir a favoritos"
                                                                    >
                                                                        {favoriteTeams.includes(row.team) ? '♥' : '♡'}
                                                                    </FavoriteButton>
                                                                </Td>
                                                            </Tr>
                                                        ))}
                                                    </tbody>
                                                </Table>
                                            </TableWrapper>
                                        </GroupCard>
                                    );
                                })}
                            </GroupsGrid>

                            <LegendContainer>
                                <LegendItem>
                                    <LegendDot />
                                    <LegendText>Clasifica a dieciseisavos</LegendText>
                                </LegendItem>
                                <LegendItem>
                                    <LegendDot2 />
                                    <LegendText>Va a tabla de mejores terceros</LegendText>
                                </LegendItem>
                            </LegendContainer>
                        </>
                    )}
                </StandingsSection>
            </DashboardGrid>
        </section>
    );
};

export default Teams;
