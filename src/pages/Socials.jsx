import { Container, Row, Col, Card, Button } from "react-bootstrap";

const socials = [
    {
        name: "LinkedIn",
        description: "Connect with me.",
        url: "https://www.linkedin.com/in/emerson-shaw-93390a327/",
    },
    {
        name: "Kattis",
        description: "Programming puzzles.",
        url: "https://open.kattis.com/users/randomcrow",
    },
    {
        name: "Codeberg",
        description: "For future open source projects",
        url: "https://codeberg.org/RandomCrow",
    },
    {
        name: "GitLab",
        description: "Another GitHub alternative.",
        url: "https://gitlab.com/RandomCrow",
    },
    {
        name: "Alt GitHub",
        description: "My alt GitHub, mostly for modding games.",
        url: "https://github.com/RandomCrow12",
    },
    {
        name: "LeetCode",
        description: "More programming puzzles.",
        url: "https://leetcode.com/u/eshaw463/",
    },
];

function Socials() {
    return (
        <div className="content">
            <Container className="py-5">
                <div className="mb-5">
                    <h1>Socials</h1>
                    <p>Find me around the internet.</p>
                </div>

                <Row className="g-4">
                    {socials.map((social) => (
                        <Col xs={12} sm={6} md={4} key={social.name}>
                            <Card className="social-card"   style={{ 
    backgroundColor: '#05070c', 
    color: '#ffffff', 
    borderColor: '#161676' 
  }}>
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>
                                        {social.name}
                                    </Card.Title>

                                    <Card.Text>
                                        {social.description}
                                    </Card.Text>

                                    <Button href={social.url} target="_blank" variant="outline-primary" className="mt-auto">
                                        Visit Profile ↗
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
}

export default Socials;