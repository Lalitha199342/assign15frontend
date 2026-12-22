import { useContext } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { StoreContext } from "./StoreContext.jsx";

const Header = () => {
    const { token, setToken } = useContext(StoreContext);
    const navigate = useNavigate();

    const logout = () => {
        setToken("");
        navigate("/login");
    };

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand as={NavLink} to="/">Ecommerce Business</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        {!token ? (
                            <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                        ) : (
                            <>
                                <Nav.Link as={NavLink} to="/cart">Cart</Nav.Link>
                                <Nav.Link onClick={logout}>Logout</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;