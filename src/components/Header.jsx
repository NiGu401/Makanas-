import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
    <div>
        <Navbar bg="danger" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home"><img src="./Imagenes/Logo.png" alt='Icono'/></Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Inicio</Nav.Link>
            <Nav.Link href="#features">Comida</Nav.Link>
            <Nav.Link href="#pricing">Postres</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header