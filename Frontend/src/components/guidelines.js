import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './guidelines.css';
const CommunityGuidelines = () => {
  const guidelines = [
    { id: 1, title: ' Be Respectful of Noise Levels' },
    { id: 2, title: 'Maintain Cleanliness' },
    { id: 3, title: 'Pets are not allowed' },
    { id: 4, title: 'Park in designated spots and respect parking rules.' },
    { id: 5, title: 'Conserve water, electricity, and shared resources responsibly.' },
    { id: 6, title: 'Engage in community events and meetings when possible.' },
    { id: 7, title: 'Dispose of trash properly and leave the area clean after use.' },
    { id: 8, title: 'Handle common areas such as lounges, fitness centers, and spas with the same care as your private residence.' },
    { id: 9, title: 'Ensure private deliveries are handled securely using designated delivery areas or concierge assistance.' },
    { id: 10, title: 'Treat staff, neighbors, and service providers with courtesy and professionalism.' },
  ];

  return (
    <>
    <nav className="navbar navbar-expand-lg navbarEvent">
    <div className="container-fluid">
      <a className="navbar-brand" href="#">
        Skyline Heights
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="/">
              Home
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>

    <Container fluid className="community-guidelines-container">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow">
            <Card.Header className=" text-center custom-header">
              <h4>COMMUNITY GUIDELINES</h4>
            </Card.Header>
            <Card.Body>
              {guidelines.map((guide) => (
                <Row key={guide.id} className="my-3 align-items-center">
                  <Col xs={2}>
                    <div className="guideline-number">{guide.id}</div>
                  </Col>
                  <Col xs={8}>
                    <h6>{guide.title}</h6>
                  </Col>
                  <Col xs={2}>
                    <Button variant="link">
                     
                    </Button>
                  </Col>
                </Row>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    </>
  );
};

export default CommunityGuidelines;
