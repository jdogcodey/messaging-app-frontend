import Header from './Header.jsx';
import Footer from './Footer.jsx'
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { setOnUnauthorized } from '../api/apiFetch.js';

export default function Root() {
    const navigate = useNavigate()

    useEffect(() => {
        setOnUnauthorized(() => {
            navigate('/login', { replace: true })
        })
    }, [navigate])
    
    return (
        <div className='page-wrapper'>
        <Header />
        <Outlet />
        <Footer />
        </div>
    )
}
