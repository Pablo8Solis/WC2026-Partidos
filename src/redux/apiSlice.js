import { createApi } from '@reduxjs/toolkit/query/react';
import axios from 'axios';

// Creamos un baseQuery personalizado utilizando Axios en lugar de Fetch
const axiosBaseQuery = ({ baseUrl } = { baseUrl: '' }) =>
  async ({ url, method = 'GET', data, params, headers = {} }) => {
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        headers: {
          ...headers,
          'X-Auth-Token': '31e82b358d274f24a3b632be07ee0900',
        },
      });
      return { data: result.data };
    } catch (axiosError) {
      let err = axiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

export const worldCupApi = createApi({
  reducerPath: 'worldCupApi',
  baseQuery: axiosBaseQuery({ baseUrl: '/v4/' }),
  endpoints: (builder) => ({
    // 1. Obtener todos los partidos de la competición (Copa del Mundo)
    getMatches: builder.query({
      query: () => ({ url: 'competitions/WC/matches' }),
    }),

    // 2. Obtener la tabla de posiciones de la competición
    getStandings: builder.query({
      query: () => ({ url: 'competitions/WC/standings' }),
    }),

    // 3. Obtener los equipos de la competición
    getTeams: builder.query({
      query: () => ({ url: 'competitions/WC/teams' }),
    }),

    // 4. Obtener partidos de un equipo en específico por su ID
    getTeamMatches: builder.query({
      query: (teamId) => ({ url: `teams/${teamId}/matches` }),
    }),

    // 5. Obtener los detalles de un partido en específico por su ID
    getMatchById: builder.query({
      query: (matchId) => ({ url: `matches/${matchId}` }),
    }),

    // 6. Obtener sólo partidos que están en vivo
    getLiveMatches: builder.query({
      query: () => ({
        url: 'competitions/WC/matches',
        params: { status: 'LIVE' } // Nota: La API también usa 'IN_PLAY' para partidos en juego
      }),
    }),

    // 7. filtrar partidos por fecha
    getMatchesByDate: builder.query({
      query: ({ dateFrom, dateTo }) => ({ url: `matches?dateFrom=${dateFrom}&dateTo=${dateTo}` }),
    }),
  }),
});

export const {
  useGetMatchesQuery,
  useGetStandingsQuery,
  useGetTeamsQuery,
  useGetTeamMatchesQuery,
  useGetMatchByIdQuery,
  useGetLiveMatchesQuery,
  useGetMatchesByDateQuery,
} = worldCupApi;
