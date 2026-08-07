import { useEffect, useState } from "react";

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../../services/category.service";

import "./AdminCategories.css";

function AdminCategories() {

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [name, setName] = useState("");

const [description, setDescription] = useState("");
const [search, setSearch] = useState("");

const [showForm, setShowForm] = useState(false);
const [editingCategoryId, setEditingCategoryId] = useState(null);
const [statusFilter, setStatusFilter] = useState("active");
const [page, setPage] = useState(1);

const [limit, setLimit] = useState(10);

const [totalCategories, setTotalCategories] = useState(0);
const fetchCategories = async () => {

    try {

        const response = await getCategories(
            search,
            statusFilter,
            page,
            limit
        );

        setCategories(response.data.categories);

        setTotalCategories(response.data.totalCategories);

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

        if (editingCategoryId) {

            await updateCategory(editingCategoryId, {
                name,
                description,
            });

            alert("Category updated successfully.");

        } else {

            await createCategory({
                name,
                description,
            });

            alert("Category created successfully.");
        }

        setName("");

        setDescription("");

        setEditingCategoryId(null);

        setShowForm(false);

        await fetchCategories();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Operation failed."
        );
    }
};
const handleEditClick = (category) => {
    setEditingCategoryId(category._id);

    setName(category.name);

    setDescription(category.description || "");

    setShowForm(true);
};

useEffect(() => {

    fetchCategories();

}, [
    search,
    statusFilter,
    page,
    limit,
]);
const handleDeleteClick = async (categoryId) => {

    const confirmed = window.confirm(
        "Are you sure you want to delete this category?"
    );

    if (!confirmed) {
        return;
    }

    try {

        await deleteCategory(categoryId);

        alert("Category deleted successfully.");

        await fetchCategories();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Failed to delete category."
        );

    }

};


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

                    onClick={() => {

                        if (showForm) {

                            setEditingCategoryId(null);

                            setName("");

                            setDescription("");

                        }

                        setShowForm(!showForm);

                    }}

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
                            {editingCategoryId ? "Update Category" : "Save Category"}
                        </button>

                    </form>

                )

            }
            <div className="category-toolbar">

                <input
                    type="text"
                    placeholder="Search Categories..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="active">Active</option>

                    <option value="inactive">Inactive</option>

                    <option value="all">All</option>

                </select>

                <select
                    value={limit}
                    onChange={(e) => {

                        setLimit(Number(e.target.value));

                        setPage(1);

                    }}
                >

                    <option value={5}>5</option>

                    <option value={10}>10</option>

                    <option value={20}>20</option>

                </select>

            </div>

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

                                <button
                                    onClick={() =>
                                        handleEditClick(category)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        handleDeleteClick(category._id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>
            <div className="pagination">

                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page}
                </span>

                <button
                    disabled={page * limit >= totalCategories}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

</div>

        </div>

    );

}

export default AdminCategories;