import { Outlet } from 'react-router-dom';
import Navbar from "./Frontend/User/Navbar";

export default function Layout() {
    return (
        <>
            <Navbar/>
            <Outlet/>
        </>
    );
} 