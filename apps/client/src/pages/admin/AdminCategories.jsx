import { useEffect, useState } from "react";

import { getCategories } from "../../services/category.service";

import "./AdminCategories.css";

function AdminCategories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchCategories = async () => {

            try {

                const response = await getCategories();

                setCategories(response.data);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load categories."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchCategories();

    }, []);

    if (loading) {

        return <h2>Loading Categories...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="admin-categories">

            <h1>

                Category Management

            </h1>

            <p>

                Total Categories : {categories.length}

            </p>

            <table className="category-table">

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Description</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        categories.map((category) => (

                            <tr key={category._id}>

                                <td>

                                    {category.name}

                                </td>

                                <td>

                                    {category.description}

                                </td>

                                <td>

                                    {

                                        category.isActive

                                            ? "Active"

                                            : "Inactive"

                                    }

                                </td>

                                <td>

                                    <button>

                                        Edit

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default AdminCategories;