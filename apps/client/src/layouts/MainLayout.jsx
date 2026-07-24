import Navbar from "../components/Navbar";

import Sidebar from "../components/Sidebar";

import "./MainLayout.css";

function MainLayout({ children }) {

    return (

        <>

            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    {children}

                </main>

            </div>

        </>

    );

}

export default MainLayout;