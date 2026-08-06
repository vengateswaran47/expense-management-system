import { useEffect, useState } from "react";

import {

    getCategories,

    createCategory,

} from "../../services/category.service";

import "./AdminCategories.css";

function AdminCategories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [name, setName] = useState("");

const [description, setDescription] = useState("");

const [showForm, setShowForm] = useState(false);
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
const handleCreateCategory = async (e) => {

    e.preventDefault();

    try {

        await createCategory({

            name,

            description,

        });

        setName("");

        setDescription("");

        setShowForm(false);

        await fetchCategories();

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to create category."

        );

    }

};

useEffect(() => {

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

            <div className="category-header">

                <button

                    className="add-category-btn"

                    onClick={() =>

                        setShowForm(!showForm)

                    }

                >

                    {

                        showForm

                            ? "Cancel"

                            : "Add Category"

                    }

                </button>

            </div>

            {

                showForm && (

                    <form

                        className="category-form"

                        onSubmit={handleCreateCategory}

                    >

                        <input

                            type="text"

                            placeholder="Category Name"

                            value={name}

                            onChange={(e) =>

                                setName(e.target.value)

                            }

                            required

                        />

                        <textarea

                            placeholder="Category Description"

                            value={description}

                            onChange={(e) =>

                                setDescription(e.target.value)

                            }

                        />

                        <button type="submit">

                            Save Category

                        </button>

                    </form>

                )

            }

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