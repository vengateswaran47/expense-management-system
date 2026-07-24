import { useEffect, useState } from "react";

import { getCategories } from "../../services/category.service";

import "./CategoryList.css";

function CategoryList() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchCategories = async () => {

            try {

                const response = await getCategories();

                setCategories(response.data);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Failed to load categories."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchCategories();

    }, []);

    if (loading) {

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="category-container">

            <h1>Categories</h1>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Description</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        categories.map((category) => (

                            <tr key={category._id}>

                                <td>{category.name}</td>

                                <td>{category.description}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default CategoryList;