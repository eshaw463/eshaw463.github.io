import { Container, Row, Col, Card, Button, Image } from "react-bootstrap";


function Projects() {
    return ( <div className="content">
        <h1>Projects</h1>
        <p>Recent projects I have worked on. Feel free to ask me more about them at <a href="mailto:eshaw463@gmail.com">eshaw463@gmail.com</a>!</p>
        <br/>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>Media Hornet</h1>
        <p><a href="https://github.com/eshaw463/cs571-p1">repo</a></p>
        <p>A media review site (like Goodreads or Letterboxd) with a user-maintained database.</p>
        <Image src={'/project_gallery/MH.png'} width={600} />
        </Card>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>MNM Robot</h1> 
        <p><a href="https://github.com/eshaw463/MNM-Robot">repo</a></p>
        <p>Revived and modified a 3D printed InMoov robot. Created custom scripts and connected it with an LLM to communicate and interact with people. The robot is now used by the Makerspace at outreach events and conventions.</p>
        <div className="flex flex-row gap-4">
            <Image src={'/project_gallery/robot1.jpg'} width={300} />
            <Image src={'/project_gallery/robot2.jpg'} width={300} />
        </div>
        </Card>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>Grand Strategy Chess</h1>
        <p><a href="https://github.com/eshaw463/gschess">repo</a>  -  <a href="https://randomcrow12.itch.io/grand-strategy-chess">itch.io</a></p>
        <p>A simple chess game with grand strategy elements, power ups, and more!</p>
        <Image src={'/project_gallery/gschess.png'} width={600} />
        </Card>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>Roomify</h1>
        <p>Version control for room decorations with suggestions of how to improve your living space. Room layouts are captured and analyzed with computer vision and returned to the user.</p>
        </Card>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>Gnostic</h1>
        <p><a href="https://github.com/lucasg52/gnostic-db">repo</a></p>
        <p>Locally-hosted knowledge storage system that scrapes websites for relevant text on a time interval. Gnostic is prefect for research and finding bits of information you forget to write down.</p>
        </Card>
        <br/>
        <Card style={{ backgroundColor: '#05070c', color: '#ffffff', borderColor: '#161676', padding: '10px'}}>
        <h1>Rabbit Hole Mods</h1>
        <p><a href="https://github.com/RandomCrow12/Rabbit-Hole-Mods">repo</a></p>
        <p>A collection of mods for the Steam version of the 2024 game Rabbit Hole.</p>
        </Card>
        <br/>

            
        </div>
    );
}

export default Projects;