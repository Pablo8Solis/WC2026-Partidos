import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import theme from './theme';
import GlobalStyles from './theme/GlobalStyles';
import Header from './COMPONENTS/HEADER';
import Home from './PAGES/HOME/Home';
import Teams from './PAGES/TEAMS/Teams';
import Thirds from './PAGES/THIRDS/Thirds';


function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/thirds" element={<Thirds />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
