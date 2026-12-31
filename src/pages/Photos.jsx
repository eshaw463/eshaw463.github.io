import { useState, useEffect } from "react";
import { Row, Col, Container, Image } from "react-bootstrap";

function Photos() {
    const GALLERY_PATH = '/gallery/';
    const MAX_IMAGES = 50;

    const [imageList, setImgList] = useState([]);

    useEffect(() => {
        async function loadImageList() {
            try {
                const res = await fetch('/images.json');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setImgList(data.slice(0, MAX_IMAGES));
            } catch (error) {
                console.error("Failed to load images:", error);
            }
        }

        loadImageList();
    }, []);

    return (
        <div className="content">
            <h1>Photos</h1>
            <p>Gallery of photos I took on vacation :)</p>
            <p>Feel free to use them for any purpose.</p>

            <Container className="mt-5">
                <Row>
                    {imageList.map((fileName) => (
                        <Col key={fileName} xs={12} sm={12} md={6} lg={4} xl={3} className="mb-4">
                            <Image
                                src={`${GALLERY_PATH}${fileName}`}
                                alt={fileName}
                                fluid
                                width={300}
                            />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
}

export default Photos;