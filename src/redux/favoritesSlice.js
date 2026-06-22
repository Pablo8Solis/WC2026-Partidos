import { createSlice } from '@reduxjs/toolkit';

const loadFromLocalStorage = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    matches: loadFromLocalStorage('favMatches', []),
    teams: loadFromLocalStorage('favTeams', []),
  },
  reducers: {
    toggleFavoriteMatch: (state, action) => {
      const matchId = action.payload;
      if (state.matches.includes(matchId)) {
        state.matches = state.matches.filter(id => id !== matchId);
      } else {
        state.matches.push(matchId);
      }
      localStorage.setItem('favMatches', JSON.stringify(state.matches));
    },
    toggleFavoriteTeam: (state, action) => {
      const teamName = action.payload;
      if (state.teams.includes(teamName)) {
        state.teams = state.teams.filter(name => name !== teamName);
      } else {
        state.teams.push(teamName);
      }
      localStorage.setItem('favTeams', JSON.stringify(state.teams));
    }
  }
});

export const { toggleFavoriteMatch, toggleFavoriteTeam } = favoritesSlice.actions;
export default favoritesSlice.reducer;
