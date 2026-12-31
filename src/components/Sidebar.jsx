import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <div className="sidebar">
            <NavLink to="/">home</NavLink>
            <NavLink to="/projects">projects</NavLink>
            <NavLink to="/socials">socials</NavLink>
            <NavLink to="/photos">photos</NavLink>

            <a
                href="https://github.com/eshaw463"
                target="_blank"
                rel="noopener noreferrer"
            >
                github
            </a>

            <a href="mailto:eshaw463@gmail.com">
                contact
            </a>
        </div>
    );
}

export default Sidebar;