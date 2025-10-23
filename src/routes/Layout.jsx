import { Link, Outlet } from "react-router";

export default function Layout() {
        return(
        <div>
        <nav className="home-link" key="home-button">
            <Link style={{ color: "white" }} to="/">
                Home
            </Link>
        </nav>
        <Outlet />
        </div>        
    );
}