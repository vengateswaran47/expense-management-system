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
import SubmittedExpenses from "./pages/manager/SubmittedExpenses";
import ReviewExpense from "./pages/manager/ReviewExpense";
import FinanceDashboard from "./pages/finance/FinanceDashboard";
import FinanceExpenseList from "./pages/finance/FinanceExpenseList";
import FinanceReviewExpense from "./pages/finance/FinanceReviewExpense";
import Profile from "./pages/profile/Profile";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import UserDetails from "./pages/admin/UserDetails";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminExpenses from "./pages/admin/AdminExpenses";
import AdminExpenseDetails from "./pages/admin/AdminExpenseDetails";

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

                    <ProtectedRoute
                     allowedRoles={["Employee"]}>

                        <MainLayout>

                            <Dashboard/>

                        </MainLayout>

                    </ProtectedRoute>

                }

            />
            <Route
                path="/categories"
                element={
                   <ProtectedRoute
                    allowedRoles={["Employee"]}>
                   <MainLayout>
                   <CategoryList />
                   </MainLayout>
                 </ProtectedRoute>
               }
            />
            <Route
               path="/expenses"
                element={
                <ProtectedRoute
                allowedRoles={["Employee"]}>
                    <MainLayout>
                        <ExpenseList />
                    </MainLayout>
                </ProtectedRoute>
                }
            />
            <Route
                path="/expenses/create"
                element={
                    <ProtectedRoute
                     allowedRoles={["Employee"]}>

                        <MainLayout>

                            <CreateExpense />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/expenses/edit/:id"
                element={
                    <ProtectedRoute
                     allowedRoles={["Employee"]}>

                        <MainLayout>

                            <EditExpense />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/manager"
                element={
                    <ProtectedRoute
                     allowedRoles={["Manager"]}>
                        <MainLayout>
                            <ManagerDashboard />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/manager/expenses"
                element={
                    <ProtectedRoute allowedRoles={["Manager"]}>
                        <MainLayout>
                            <SubmittedExpenses />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/manager/expenses/:expenseId"
                element={
                    <ProtectedRoute allowedRoles={["Manager"]}>
                        <MainLayout>
                            <ReviewExpense />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/finance"
                element={
                    <ProtectedRoute allowedRoles={["Finance"]}>
                        <MainLayout>
                            <FinanceDashboard />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/finance/expenses"
                element={
                    <ProtectedRoute allowedRoles={["Finance"]}>
                        <MainLayout>
                            <FinanceExpenseList />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/finance/expenses/:expenseId"
                element={
                    <ProtectedRoute allowedRoles={["Finance"]}>
                        <MainLayout>
                            <FinanceReviewExpense />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>

                        <MainLayout>

                            <Profile />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin"
                element={
                    <ProtectedRoute
                        allowedRoles={["Admin"]}
                    >
                        <MainLayout>

                            <AdminDashboard />

                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/users"
                element={
                    <ProtectedRoute
                        allowedRoles={["Admin"]}
                    >
                        <MainLayout>

                            <UserManagement />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/users/:userId"
                element={
                    <ProtectedRoute
                        allowedRoles={["Admin"]}
                    >
                        <MainLayout>

                            <UserDetails />

                        </MainLayout>

                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/categories"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <AdminCategories />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/expenses"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <MainLayout>
                            <AdminExpenses />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/expenses/:expenseId"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <MainLayout>
                            <AdminExpenseDetails />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

        </Routes>


    );

}

export default App;