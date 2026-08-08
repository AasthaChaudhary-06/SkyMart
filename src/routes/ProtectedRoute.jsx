import React from 'react'
import { Navigate, Outlet } from 'react-router'

const ProtectedRoute = () => {
    const { currentLogin } = useContext(MyContext);

    if(!currentLogin){
        return <Navigate to="/login" />
    }

  return <Outlet/>
}

export default ProtectedRoute
