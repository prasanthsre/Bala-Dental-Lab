import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Dropdown from 'react-bootstrap/Dropdown';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { FaTooth } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NavDropdown from 'react-bootstrap/NavDropdown';




const AppNavbar = () => {
  return (
    <Navbar expand="lg" bg="light" className="bg-body-tertiary fixed/* -top */ shadow-sm" 
     >
      <Container>
        {/* Brand */}
      <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
  <FaTooth size={32} color="red" className="me-2" />
  <span>Bala Dental Lab</span>
</Navbar.Brand>


        {/* Toggle for mobile view */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav>
            {/* Home Link */}
            <Nav.Link as={Link} to="/" className="fw-bold">
              Home
            </Nav.Link>
             <Nav.Link as={Link} to="/products" className="fw-bold">
              Product
            </Nav.Link>

                     {/*  <NavDropdown
              title="Products"
              id="products-dropdown"
              className="fw-bold"
            >
              <NavDropdown.Item as={Link} to="/zirconia">
                <i className="bi bi-lightning-fill me-1"></i> Zirconia
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/implants">
                <i className="bi bi-gear-fill me-1"></i> Implants
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/ceramic">
                <i className="bi bi-star-fill me-1"></i> Ceramic
              </NavDropdown.Item>
            </NavDropdown> */}

            {/* Contact Us Link */}
            <Nav.Link as={Link} to="/contact" className="fw-bold">
              Contact Us
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
