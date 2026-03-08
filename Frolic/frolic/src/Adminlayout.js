import { Outlet } from 'react-router-dom';
import AdminNavbar from './Frontend/Admin/AdminNavbar';

export default function Layout() {
    return (
        <>
            <AdminNavbar/>
            <Outlet/>
        </>
    );
} 