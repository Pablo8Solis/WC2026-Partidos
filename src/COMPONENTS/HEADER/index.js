
import { HeaderContainer, ListContainer, LogoContainer, ListItem, StylesSectionContainer } from "./styles";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <StylesSectionContainer>
            <HeaderContainer>
                <LogoContainer>
                    <img src="/assets/img/logo.webp" alt="Logo OffSide26" style={{ width: "3rem" }} />
                    <p>Fwc 26</p>
                </LogoContainer>
                <nav>
                    <ListContainer>
                        <ListItem><Link to="/">Inicio</Link></ListItem>
                        <ListItem><Link to="/teams">Teams</Link></ListItem>
                        <ListItem><Link to="/thirds">Terceros</Link></ListItem>
                    </ListContainer>
                </nav>
            </HeaderContainer>

        </StylesSectionContainer>
    );
}

export default Header;