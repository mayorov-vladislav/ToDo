import { useEffect } from 'react';
import Header from '../Header/Header';

function Dashboard() {
    useEffect(() => {
        document.title = "Dashboard";
    }, [])

    return (
        <>
            <Header />
        </>
    )
}

export default Dashboard;