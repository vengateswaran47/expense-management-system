import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {
    Routes,
    Route,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import { useNavigate } from "react-router-dom";
import { logout } from "./utils/auth";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/employee/Dashboard";


function App(){

    return(

        <Routes>

            <Route

                path="/login"

                element={<Login/>}

            />

            <Route

                path="/"

                element={

                    <ProtectedRoute>

                        <MainLayout>

                            <Dashboard/>

                        </MainLayout>

                    </ProtectedRoute>

                }

            />

        </Routes>

    );

}

export default App;