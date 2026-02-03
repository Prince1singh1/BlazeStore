import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import { ChevronRight, Home } from 'lucide-react';
import './Category.css';

const CategoryPage = () => {
    const { id } = useParams();
    const category = categories.find(c => c.id === id);
    const categoryProducts = products.filter(p => p.category === id);

    if (!category) {
        return (
            <div className="container py-20 text-center">
                <h2>Category Not Found</h2>
                <Link to="/" className="btn-primary mt-4">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="category-page">
            <div className="category-header">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/"><Home size={14} /></Link>
                        <ChevronRight size={14} />
                        <span>{category.name}</span>
                    </div>
                    <h1 className="pixel-font">{category.name}</h1>
                    <p>Showing all products in {category.name}</p>
                </div>
            </div>

            <div className="container py-10">
                <div className="category-layout">
                    <aside className="sidebar">
                        <h3>Categories</h3>
                        <ul className="cat-list">
                            {categories.map(cat => (
                                <li key={cat.id} className={cat.id === id ? 'active' : ''}>
                                    <Link to={`/category/${cat.id}`}>{cat.name}</Link>
                                </li>
                            ))}
                        </ul>

                        <div className="support-sidebar glass-card">
                            <h4>Need Help?</h4>
                            <p>Contact our support team if you have issues with your purchase.</p>
                            <Link to="/support" className="btn-outline">Support</Link>
                        </div>
                    </aside>

                    <main className="content">
                        <div className="products-grid">
                            {categoryProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
