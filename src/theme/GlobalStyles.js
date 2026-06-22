import { createGlobalStyle } from 'styled-components';
import reset from 'styled-reset';

const GlobalStyles = createGlobalStyle`
  ${reset}

  @font-face {
    font-family: 'FWC26-Semi';
    src: url('/assets/FWC26-fontiko/FWC26-SemiExpandedMedium.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-SemiExpandedBlack';
    src: url('/assets/FWC26-fontiko/FWC26-SemiExpandedBlack.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-CondensedMedium';
    src: url('/assets/FWC26-fontiko/FWC26-CondensedMedium.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-CondensedRegular';
    src: url('/assets/FWC26-fontiko/FWC26-CondensedRegular.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalBlack';
    src: url('/assets/FWC26-fontiko/FWC26-NormalBlack.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalMedium';
    src: url('/assets/FWC26-fontiko/FWC26-NormalMedium.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-ExpandedBlack';
    src: url('/assets/FWC26-fontiko/FWC26-ExpandedBlack.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-SemiExpandedMedium';
    src: url('/assets/FWC26-fontiko/FWC26-SemiExpandedMedium.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalLight';
    src: url('/assets/FWC26-fontiko/FWC26-NormalLight.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalRegular';
    src: url('/assets/FWC26-fontiko/FWC26-NormalRegular.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalBold';
    src: url('/assets/FWC26-fontiko/FWC26-NormalBold.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-CondensedBold';
    src: url('/assets/FWC26-fontiko/FWC26-CondensedBold.otf') format('opentype');
  }
  @font-face {
    font-family: 'FWC26-NormalThin';
    src: url('/assets/FWC26-fontiko/FWC26-NormalThin.otf') format('opentype');
  }

  * {
    box-sizing: border-box;
  }

  body {
    //font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    background-color: #0b0f19;
    color: #f3f4f6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-size: 16px; /* 1rem = 10px*/   
    box-sizing: border-box;
  }

  html{
    font-size: 62.5%;
    scroll-snap-type: y mandatory;
    overscroll-behavior-y: none;
    }

    a{
        text-decoration: none;
        color: inherit;
    }
    
    img{
        max-width: 100%;
            
    }
`;

export default GlobalStyles;