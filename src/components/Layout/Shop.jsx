
import React, { useMemo, useState } from "react";
import backgroundshop from '../../assets/backgroundshop.png'
import productMobile from "../../assets/productMobile.png";
import wirelessheadphone from "../../assets/wirelessheadphone.png";
import smartwatchnew from "../../assets/smartwatchnew.png";
import wirelessearbuds from "../../assets/wirelessearbuds.png";
import gamingheadset from "../../assets/gamingheadset.png";
import lightkeyboard from "../../assets/lightkeyboard.png";
import laptopproduct from "../../assets/laptopproduct.png";
import bluetoothSpeakerwireless from "../../assets/bluetoothSpeakerwireless.png";
import tabletphone from "../../assets/tabletphone.png";
import headphonenormal from "../../assets/headphonenormal.png";
import bluetoothspeaker from "../../assets/bluetoothspeaker.png";
import fitnesswatch from "../../assets/fitnesswatch.png";

const categories = [
    {
        name: "All Products",
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M12 3v6" />
                <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
                <path d="M3.054 9.013h17.893" />
            </svg>
        ),

    },
    { name: "Mobile Tablets", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tablet-smartphone preview-icon"><path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.4" /><path d="M7 18h.01" /><rect x="3" y="8" width="8" height="14" rx="2" /></svg>) },
    { name: "Headphones", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headphones preview-icon"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" /></svg>) },
    { name: "Smart Watches", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-watch preview-icon"><path d="M12 10v2.2l1.6 1" /><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" /><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" /><circle cx="12" cy="12" r="6" /></svg>) },
    { name: "Earbuds", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-earbuds preview-icon"><path d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" /><path d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" /></svg>) },
    { name: "Speakers", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-speaker preview-icon"><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M12 6h.01" /><circle cx="12" cy="14" r="4" /><path d="M12 14h.01" /></svg>) },
    { name: "Laptops", icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop preview-icon"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" /><path d="M20.054 15.987H3.946" /></svg>) },
];


const products = [
    {
        id: 1,
        name: "Smartphone Pro Max",
        category: "Mobile Tablets",
        price: 89999,
        rating: 4.5,
        reviews: 1200,
        image: productMobile,
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "Headphones",
        price: 4999,
        rating: 4.5,
        reviews: 856,
        image: wirelessheadphone,
    },
    {
        id: 3,
        name: "Smart Watch Series 8",
        category: "Smart Watches",
        price: 6999,
        rating: 4.6,
        reviews: 723,
        image: smartwatchnew,
    },
    {
        id: 4,
        name: "Wireless Earbuds",
        category: "Earbuds",
        price: 2499,
        rating: 4.4,
        reviews: 927,
        image: wirelessearbuds,
    },
    {
        id: 5,
        name: "Gaming Headset",
        category: "Headphones",
        price: 3999,
        rating: 4.7,
        reviews: 640,
        image: gamingheadset,
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        category: "Gaming Accessories",
        price: 2999,
        rating: 4.6,
        reviews: 531,
        image: lightkeyboard,
    },
    {
        id: 7,
        name: 'Laptop Pro 14"',
        category: "Laptops",
        price: 65999,
        rating: 4.5,
        reviews: 712,
        image: laptopproduct,
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Speakers",
        price: 3499,
        rating: 4.4,
        reviews: 603,
        image: bluetoothSpeakerwireless,
    },
    {
        id: 9,
        name: "Premium Tablet",
        category: "Mobile Tablets",
        price: 24999,
        rating: 4.5,
        reviews: 430,
        image: tabletphone,
    },
    {
        id: 10,
        name: "Wireless Headset",
        category: "Headphones",
        price: 5999,
        rating: 4.6,
        reviews: 350,
        image: headphonenormal,
    },
    {
        id: 11,
        name: "Portable Speaker",
        category: "Speakers",
        price: 1999,
        rating: 4.3,
        reviews: 280,
        image: bluetoothspeaker,
    },
    {
        id: 12,
        name: "Smart Fitness Watch",
        category: "Smart Watches",
        price: 4499,
        rating: 4.5,
        reviews: 520,
        image: fitnesswatch,
    },
];

const Shop = () => {
    const [selectedCategory, setSelectedCategory] =
        useState("All Products");

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [wishlist, setWishlist] = useState([]);
    const [cart, setCart] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 9;

    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory =
                selectedCategory === "All Products" ||
                product.category === selectedCategory;

            const matchesSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });

        // if (sortBy === "low") {
        //     result.sort((a, b) => a.price - b.price);
        // } else if (sortBy === "high") {
        //     result.sort((a, b) => b.price - a.price);
        // } else if (sortBy === "newest") {
        //     result.sort(
        //         (a, b) => Number(b.isNew) - Number(a.isNew)
        //     );
        // }

        return result;
    }, [selectedCategory, search, sortBy]);

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const displayedProducts = filteredProducts.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
    );

    const toggleWishlist = (id) => {
        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find(
                (item) => item.id === product.id
            );

            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(price);

    return (
        <main className="bg-white min-h-screen font-dm ">

            {/* Shop Heading */}
            <section className="relative overflow-hidden bg-cover bg-center bg-no-repeat overflow-hidden bg-gradient-to-r from-[#fff8f2] via-white to-[#fff0e5] py-16 md:py-20 text-center " style={{ backgroundImage: `url("${backgroundshop}")` }}>
                <div className="relative z-10 max-w-7xl mx-auto px-5">
                    <p className="text-[#F56900] font-bold text-xs tracking-[3px] mb-3">
                        OUR PRODUCTS
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                        Explore Our{" "}
                        <span className="text-[#F56900]">Products</span>
                    </h1>

                    <p className="text-gray-500 mt-4 text-sm md:text-base">
                        Discover amazing products at the best prices.
                    </p>
                </div>

                <div className="absolute -top-24 -left-20 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-60" />
                <div className="absolute -bottom-32 -right-20 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-60" />
            </section>

            {/* Main Shop Content */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-10">

                <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">

                    {/* Sidebar */}
                    <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start lg:h-fit lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">

                        <div className="border border-gray-100 rounded-2xl p-5 shadow-sm">

                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#F56900"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M15 12H3" />
                                    <path d="M3 5h18" />
                                    <path d="M9 19H3" />
                                </svg>

                                Categories
                            </h2>

                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.name}
                                        onClick={() => {
                                            setSelectedCategory(category.name);
                                            setCurrentPage(1);
                                        }}
                                        className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm transition-all ${selectedCategory === category.name
                                            ? "bg-orange-50 text-[#F56900] border-l-4 border-[#F56900]"
                                            : "text-gray-700 hover:bg-gray-50"
                                            }`}
                                    >
                                        <span className="flex items-center gap-3 font-medium">
                                            <span className="text-xl">
                                                {category.icon}
                                            </span>
                                            {category.name}
                                        </span>

                                        {/* <span className="bg-gray-100 text-gray-600 rounded-full px-2 py-1 text-xs">
                                            {category.count}
                                        </span> */}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Promotional Card */}
                        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-orange-100 to-orange-50 p-5 relative min-h-[230px] flex flex-col justify-center">
                            <p className="text-2xl font-bold text-gray-900">
                                Smart Tech
                            </p>

                            <p className="text-2xl font-bold text-[#F56900]">
                                Better Life
                            </p>

                            <p className="text-gray-600 text-sm mt-2 max-w-[150px]">
                                Upgrade your lifestyle with the latest gadgets.
                            </p>

                            <button className="mt-5 bg-[#F56900] text-white rounded-full px-5 py-2.5 text-sm font-semibold w-fit hover:bg-orange-600 transition">
                                Shop Now →
                            </button>
                        </div>

                    </aside>

                    {/* Products Section */}
                    <div className="min-w-0">

                        {/* Search and Sorting */}
                        <div className="flex flex-col xl:flex-row gap-3 mb-6">

                            <div className="relative flex-1">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F56900] text-xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search preview-icon"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#F56900] transition text-sm"
                                />
                            </div>

                            {/* <select
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#F56900] bg-white cursor-pointer"
                            >
                                <option value="featured">Featured</option>
                                <option value="newest">Newest</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                            </select> */}

                        </div>

                        {/* Results Count */}
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="font-semibold text-gray-800">
                                {selectedCategory === "All Products"
                                    ? "All Products"
                                    : selectedCategory}
                            </h2>

                            <p className="text-sm text-gray-500">
                                Showing {displayedProducts.length} of{" "}
                                {filteredProducts.length} products
                            </p>
                        </div>

                        {/* Product Grid */}
                        {displayedProducts.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3  gap-4">

                                {displayedProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="group border border-gray-200 rounded-2xl p-3 md:p-4 hover:shadow-lg hover:border-orange-100 transition-all duration-300"
                                    >

                                        {/* Product Image */}
                                        <div className="relative bg-white rounded-xl h-40 md:h-52 flex items-center justify-center overflow-hidden">

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-contain p-3 group-hover:scale-105 transition duration-300"
                                            />

                                            {/* New Badge */}
                                            {product.isNew && (
                                                <span className="absolute top-3 left-3 bg-[#F56900] text-white text-[10px] px-2 py-1 rounded-full">
                                                    NEW
                                                </span>
                                            )}

                                            {/* Wishlist */}
                                            <button
                                                onClick={() => toggleWishlist(product.id)}
                                                aria-label="Toggle wishlist"
                                                className="absolute top-3 right-3 bg-white shadow-sm w-8 h-8 rounded-full flex items-center justify-center hover:text-[#F56900] transition"
                                            >
                                                <span className={`text-xl ${wishlist.includes(product.id)
                                                    ? "text-red-500"
                                                    : "text-gray-500"
                                                    }`}>
                                                    {wishlist.includes(product.id) ? "♥" : (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>)}
                                                </span>
                                            </button>

                                        </div>

                                        {/* Product Details */}
                                        <div className="pt-4">

                                            <p className="text-xs text-gray-400 mb-1">
                                                {product.category}
                                            </p>

                                            <h3 className="font-semibold text-gray-900 text-sm md:text-base truncate">
                                                {product.name}
                                            </h3>

                                            <div className="flex items-center gap-1 mt-2 text-sm">
                                                <span className="text-orange-500">★</span>
                                                <span className="font-semibold text-orange-500">
                                                    {product.rating}
                                                </span>
                                                <span className="text-gray-400 text-xs">
                                                    ({product.reviews.toLocaleString("en-IN")} reviews)
                                                </span>
                                            </div>

                                            <p className="text-base font-bold text-gray-900 mt-2">
                                                {formatPrice(product.price)}
                                            </p>

                                            {/* Add To Cart */}
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="w-full mt-3 bg-[#F56900] hover:bg-orange-600 text-white py-2.5 rounded-xl text-xs md:text-sm font-semibold transition flex items-center justify-center gap-2"
                                            >
                                                <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart preview-icon"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" /></svg></span>
                                                Add to Cart
                                            </button>

                                        </div>
                                    </div>
                                ))}

                            </div>
                        ) : (
                            <div className="text-center py-20 border border-gray-100 rounded-2xl">
                                <p className="text-4xl mb-3">🔍</p>
                                <h3 className="font-bold text-xl text-gray-800">
                                    No Products Found
                                </h3>
                                <p className="text-gray-500 text-sm mt-2">
                                    Try another search or category.
                                </p>

                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setSelectedCategory("All Products");
                                    }}
                                    className="mt-5 text-[#F56900] font-semibold"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-2 mt-10">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((p) => p - 1)}
                                    className="w-10 h-10 rounded-xl border border-gray-200 disabled:opacity-40 hover:border-[#F56900]"
                                >
                                    ‹
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, i) => i + 1
                                ).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`w-10 h-10 rounded-xl border text-sm font-semibold transition ${currentPage === page
                                            ? "bg-[#F56900] text-white border-[#F56900]"
                                            : "border-gray-200 hover:border-[#F56900]"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((p) => p + 1)}
                                    className="w-10 h-10 rounded-xl border border-gray-200 disabled:opacity-40 hover:border-[#F56900]"
                                >
                                    ›
                                </button>

                            </div>
                        )}

                    </div>
                </div>
            </section>

        </main>
    );
};

export default Shop;
