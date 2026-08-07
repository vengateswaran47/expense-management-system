import { useEffect, useState } from "react";

import {
    getCategories,
    updateCategory,
} from "../../services/category.service";

import "./CategoryList.css";

function CategoryList() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [editingCategory, setEditingCategory] = useState(null);

    const [showEditModal, setShowEditModal] = useState(false);

    const [editForm, setEditForm] = useState({

        name: "",

        description: "",

    });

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
    const openEditModal = (category) => {

        setEditingCategory(category);

        setEditForm({

            name: category.name,

            description: category.description,

        });

        setShowEditModal(true);

    };

    const closeEditModal = () => {

        setEditingCategory(null);

        setShowEditModal(false);

        setEditForm({

            name: "",

            description: "",

        });

    };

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

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        categories.map((category) => (

                            <tr key={category._id}>

                                <td>{category.name}</td>

                                <td>{category.description}</td>

                                <td>

                                    <button

                                        onClick={() =>

                                            openEditModal(category)

                                        }

                                    >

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

export default CategoryList;