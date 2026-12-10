import { Navigate, Outlet } from "react-router-dom"

export function ProtectedRoute({ token }) {
    if (!token) {
        return <Navigate to='/login' />
    } else return <Outlet />
}