import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavoriteTeam } from '../../redux/favoritesSlice';
import { useGetStandingsQuery } from '../../redux/apiSlice';

import {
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
} from "./styles";

const Thirds = () => {
    const dispatch = useDispatch();

    // Select favorite teams from Redux store
    const favoriteTeams = useSelector((state) => state.favorites.teams);

    // Fetch standings data using RTK Query
    const { data: standingsResponse, isLoading } = useGetStandingsQuery();

    const handleToggleFavorite = (teamName) => {
        dispatch(toggleFavoriteTeam(teamName));
    };

    // 1. Extract 3rd place teams from all groups
    const thirdPlacedTeams = [];
    if (standingsResponse?.standings) {
        standingsResponse.standings.forEach(groupObj => {
            const thirdPlaceRow = groupObj.table.find(row => row.position === 3);
            if (thirdPlaceRow) {
                thirdPlacedTeams.push({
                    teamName: thirdPlaceRow.team.name,
                    crest: thirdPlaceRow.team.crest,
                    group: groupObj.group.replace('Group ', 'Grupo '),
                    pj: thirdPlaceRow.playedGames,
                    dg: thirdPlaceRow.goalDifference,
                    gf: thirdPlaceRow.goalsFor,
                    pts: thirdPlaceRow.points
                });
            }
        });
    }

    // 2. Sort teams by:
    //    1st: Points (pts)
    //    2nd: Goal Difference (dg)
    //    3rd: Goals For (gf)
    const sortedThirds = [...thirdPlacedTeams].sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        if (b.dg !== a.dg) return b.dg - a.dg;
        return b.gf - a.gf;
    });

    return (
        <section>
            <ThirdsStyleContainer>
                <img src="/assets/img/3200x1800_KBYG_Hero_Monterrey.avif" alt="Thirds Banner" />
                <h1>
                    Fifa World Cup 2026 <br /> <span>Terceros</span>
                </h1>
            </ThirdsStyleContainer>

            <DashboardGrid>
                <ThirdsSection>
                    <SectionTitle>Tabla de Mejores Terceros</SectionTitle>
                    <SectionSubtitle style={{ marginBottom: '2.5rem' }}>
                        Clasificación de los equipos en 3° lugar de cada grupo. Los 8 mejores avanzan a dieciseisavos de final.
                    </SectionSubtitle>

                    {isLoading ? (
                        <p style={{ fontSize: '1.4rem', color: '#71717a' }}>Cargando mejores terceros...</p>
                    ) : sortedThirds.length > 0 ? (
                        <>
                            <TableWrapper>
                                <Table>
                                    <TableHead>
                                        <tr>
                                            <Th style={{ width: '8%' }}>Pos</Th>
                                            <Th style={{ width: '12%' }}>Grupo</Th>
                                            <Th style={{ width: '40%' }}>Equipo</Th>
                                            <Th align="center">PJ</Th>
                                            <Th align="center">DG</Th>
                                            <Th align="center">GF</Th>
                                            <Th align="center">PTS</Th>
                                            <Th align="center" style={{ width: '10%' }}></Th>
                                        </tr>
                                    </TableHead>
                                    <tbody>
                                        {sortedThirds.map((row, index) => {
                                            const rank = index + 1;
                                            const isClassified = rank <= 8; // Top 8 qualify

                                            return (
                                                <Tr 
                                                    key={row.teamName} 
                                                    $highlight={isClassified} 
                                                    $isEliminated={!isClassified}
                                                >
                                                    <Td>
                                                        <RankNumber 
                                                            $highlight={isClassified} 
                                                            $isEliminated={!isClassified}
                                                        >
                                                            {rank}
                                                        </RankNumber>
                                                    </Td>
                                                    <Td>
                                                        <GroupBadge>{row.group.replace('Grupo ', '')}</GroupBadge>
                                                    </Td>
                                                    <Td>
                                                        <TeamCell>
                                                            {row.crest && (
                                                                <img 
                                                                    src={row.crest} 
                                                                    alt="" 
                                                                    style={{ width: '2.8rem', height: '2rem', objectFit: 'contain', borderRadius: '0.2rem', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }} 
                                                                />
                                                            )}
                                                            <span style={{ fontWeight: 'bold' }}>{row.teamName}</span>
                                                        </TeamCell>
                                                    </Td>
                                                    <Td align="center">{row.pj}</Td>
                                                    <Td 
                                                        align="center" 
                                                        $highlight={isClassified && row.dg > 0} 
                                                        $isEliminated={!isClassified && row.dg > 0}
                                                    >
                                                        {row.dg > 0 ? `+${row.dg}` : row.dg}
                                                    </Td>
                                                    <Td align="center">{row.gf}</Td>
                                                    <Td 
                                                        align="center" 
                                                        $bold 
                                                        $highlight={isClassified} 
                                                        $isEliminated={!isClassified}
                                                    >
                                                        {row.pts}
                                                    </Td>
                                                    <Td align="center">
                                                        <FavoriteButton 
                                                            $isFav={favoriteTeams.includes(row.teamName)}
                                                            onClick={() => handleToggleFavorite(row.teamName)}
                                                            aria-label="Favorito"
                                                        >
                                                            {favoriteTeams.includes(row.teamName) ? '♥' : '♡'}
                                                        </FavoriteButton>
                                                    </Td>
                                                </Tr>
                                            );
                                        })}
                                    </tbody>
                                </Table>
                            </TableWrapper>

                            <LegendContainer>
                                <LegendItem>
                                    <LegendDot />
                                    <LegendText>Clasifica a dieciseisavos (Top 8)</LegendText>
                                </LegendItem>
                                <LegendItem>
                                    <LegendDot2 />
                                    <LegendText>Eliminado (Últimos 4)</LegendText>
                                </LegendItem>
                            </LegendContainer>
                        </>
                    ) : (
                        <p style={{ fontSize: '1.4rem', color: '#71717a' }}>No hay datos disponibles para calcular los mejores terceros.</p>
                    )}
                </ThirdsSection>
            </DashboardGrid>
        </section>
    );
};

export default Thirds;
