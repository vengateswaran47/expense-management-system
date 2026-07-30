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
import CategoryList from "./pages/category/CategoryList";
import ExpenseList from "./pages/expense/ExpenseList";
import CreateExpense from "./pages/expense/CreateExpense";
import EditExpense from "./pages/expense/EditExpense";
import ManagerDashboard from "./pages/manager/ManagerDashboard";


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
            <Route
                path="/categories"
                element={
                   <ProtectedRoute>
                   <MainLayout>
                   <CategoryList />
                   </MainLayout>
                 </ProtectedRoute>
               }
            />
            <Route
               path="/expenses"
                element={
                <ProtectedRoute>
                    <MainLayout>
                        <ExpenseList />
                    </MainLayout>
                </ProtectedRoute>
                }
            />
            <Route
                path="/expenses/create"
                element={
                    <ProtectedRoute>

                        <MainLayout>

                            <CreateExpense />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/expenses/edit/:id"
                element={
                    <ProtectedRoute>

                        <MainLayout>

                            <EditExpense />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route

                    path="/manager"

                    element={

                        <ProtectedRoute>

                            <MainLayout>

                                <ManagerDashboard />

                            </MainLayout>

                        </ProtectedRoute>

                    }

                />

        </Routes>

    );

}

export default App;