import React from 'react';
import {BrowserRouter, Router, Route,Routes} from 'react-router-dom'
import ProtectedLayout from './ProtectedLayout';
import LoginPage from '../pages/public/login/LoginPage';
import NotFoundPage from '../pages/utility/NotFoundPage';

const RouterSetup = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='' element={<ProtectedLayout/>}>
                <Route path='' element={<LoginPage/>}/>
                </Route>
                <Route path='' element ={<NotFoundPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}
export default RouterSetup;