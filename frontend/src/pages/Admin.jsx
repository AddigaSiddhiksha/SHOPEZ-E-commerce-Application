import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Admin = ({ isGateway = false }) => {
    const { backendUrl, adminToken, setAdminToken, getProductsData, navigate } = useContext(ShopContext);
    const [activeTab, setActiveTab] = useState('add');

    // Login state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Add product state
    const [images, setImages] = useState([null, null, null, null]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Men');
    const [subCategory, setSubCategory] = useState('Topwear');
    const [sizes, setSizes] = useState([]);
    const [bestseller, setBestseller] = useState(false);

    // List products state
    const [productList, setProductList] = useState([]);

    // Orders state
    const [orders, setOrders] = useState([]);

    // --- Auth ---
    const handleAdminLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(backendUrl + '/api/user/admin', { email, password });
            if (response.data.success) {
                setAdminToken(response.data.token);
                localStorage.setItem('adminToken', response.data.token);
                toast.success("Admin Login Successful");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    const handleAdminLogout = () => {
        setAdminToken('');
        localStorage.removeItem('adminToken');
        toast.success("Admin Logged Out");
    };

    // --- Add Product ---
    const handleImageChange = (index, file) => {
        const updated = [...images];
        updated[index] = file;
        setImages(updated);
    };

    const toggleSize = (size) => {
        setSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('description', description);
            formData.append('price', price);
            formData.append('category', category);
            formData.append('subCategory', subCategory);
            formData.append('sizes', JSON.stringify(sizes));
            formData.append('bestseller', bestseller);

            images.forEach((img, i) => {
                if (img) formData.append(`image${i + 1}`, img);
            });

            const response = await axios.post(backendUrl + '/api/product/add', formData, {
                headers: { token: adminToken }
            });

            if (response.data.success) {
                toast.success(response.data.message);
                setName('');
                setDescription('');
                setPrice('');
                setImages([null, null, null, null]);
                setSizes([]);
                setBestseller(false);
                getProductsData();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    // --- List Products ---
    const fetchProducts = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/product/list');
            if (response.data.success) {
                setProductList(response.data.products);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    const removeProduct = async (id) => {
        try {
            const response = await axios.post(backendUrl + '/api/product/remove', { id }, {
                headers: { token: adminToken }
            });
            if (response.data.success) {
                toast.success(response.data.message);
                fetchProducts();
                getProductsData();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    // --- Orders ---
    const fetchOrders = async () => {
        try {
            const response = await axios.post(backendUrl + '/api/order/list', {}, {
                headers: { token: adminToken }
            });
            if (response.data.success) {
                setOrders(response.data.orders.reverse());
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    const updateOrderStatus = async (orderId, status) => {
        try {
            const response = await axios.post(backendUrl + '/api/order/status', { orderId, status }, {
                headers: { token: adminToken }
            });
            if (response.data.success) {
                toast.success("Status Updated");
                fetchOrders();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (adminToken) {
            if (activeTab === 'list') fetchProducts();
            if (activeTab === 'orders') fetchOrders();
        }
    }, [adminToken, activeTab]);

    useEffect(() => {
        if (adminToken) {
            navigate('/admin');
        }
    }, [adminToken]);

    // ===== LOGIN SCREEN =====
    if (!adminToken) {
        return (
            <div className={isGateway ? "w-full flex items-center justify-center" : "min-h-[80vh] flex items-center justify-center"}>
                <form onSubmit={handleAdminLogin} className={`flex flex-col items-center w-[90%] sm:max-w-96 m-auto text-gray-800 ${isGateway ? 'mt-4 gap-5' : 'bg-white shadow-lg rounded-lg p-8 mt-14 gap-5'}`}>
                    <div className="inline-flex items-center gap-2 mb-2 mt-4">
                        <p className="prata-regular text-3xl text-gray-800">Admin Panel</p>
                        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
                    </div>
                    <p className="text-gray-500 text-xs text-center mb-2">Login with admin credentials to manage the store</p>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-800"
                        placeholder="Admin Email"
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-800"
                        placeholder="Admin Password"
                        required
                    />
                    <button type="submit" className="bg-black text-white font-light px-8 py-2 mt-4 hover:bg-gray-800 transition-colors w-fit">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    // ===== DASHBOARD =====
    return (
        <div className="border-t min-h-[80vh]">
            {/* Header */}
            <div className="flex items-center justify-between py-4 mb-4">
                <h2 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h2>
                <button onClick={handleAdminLogout} className="bg-gray-800 text-white px-6 py-2 rounded-md text-sm hover:bg-gray-700 transition-colors">
                    Logout
                </button>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 mb-8 border-b">
                {[
                    { key: 'add', label: 'Add Item' },
                    { key: 'list', label: 'List Items' },
                    { key: 'orders', label: 'Orders' }
                ].map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${activeTab === tab.key
                            ? 'border-black text-black'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* ===== ADD ITEM TAB ===== */}
            {activeTab === 'add' && (
                <form onSubmit={handleAddProduct} className="flex flex-col gap-4 max-w-2xl">
                    {/* Image Upload */}
                    <div>
                        <p className="mb-2 font-medium text-gray-700">Upload Images (up to 4)</p>
                        <div className="flex gap-3">
                            {images.map((img, i) => (
                                <label key={i} className="cursor-pointer">
                                    <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden hover:border-gray-500 transition-colors">
                                        {img ? (
                                            <img src={URL.createObjectURL(img)} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-gray-400 text-2xl">+</span>
                                        )}
                                    </div>
                                    <input type="file" accept="image/*" hidden onChange={(e) => handleImageChange(i, e.target.files[0])} />
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Name */}
                    <div>
                        <p className="mb-1 font-medium text-gray-700">Product Name</p>
                        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" type="text" placeholder="Type here" required />
                    </div>

                    {/* Description */}
                    <div>
                        <p className="mb-1 font-medium text-gray-700">Product Description</p>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Write content here" required />
                    </div>

                    {/* Category, SubCategory, Price */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <p className="mb-1 font-medium text-gray-700">Category</p>
                            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>
                            </select>
                        </div>
                        <div className="flex-1">
                            <p className="mb-1 font-medium text-gray-700">Sub Category</p>
                            <select value={subCategory} onChange={(e) => setSubCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                                <option value="Topwear">Topwear</option>
                                <option value="Bottomwear">Bottomwear</option>
                                <option value="Winterwear">Winterwear</option>
                            </select>
                        </div>
                        <div className="flex-1">
                            <p className="mb-1 font-medium text-gray-700">Price ($)</p>
                            <input value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" type="number" placeholder="25" required />
                        </div>
                    </div>

                    {/* Sizes */}
                    <div>
                        <p className="mb-2 font-medium text-gray-700">Sizes</p>
                        <div className="flex gap-2">
                            {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                <button type="button" key={s} onClick={() => toggleSize(s)}
                                    className={`px-4 py-1.5 rounded border text-sm transition-colors ${sizes.includes(s) ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-500'}`}>
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Bestseller */}
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="bestseller" checked={bestseller} onChange={() => setBestseller(prev => !prev)} />
                        <label htmlFor="bestseller" className="text-gray-700 cursor-pointer">Add to Bestseller</label>
                    </div>

                    <button type="submit" className="bg-black text-white px-10 py-3 text-sm rounded-md hover:bg-gray-800 transition-colors w-fit mt-2">
                        ADD PRODUCT
                    </button>
                </form>
            )}

            {/* ===== LIST ITEMS TAB ===== */}
            {activeTab === 'list' && (
                <div className="flex flex-col gap-2">
                    {/* Header Row */}
                    <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-2 px-3 bg-gray-100 rounded text-sm font-medium text-gray-700">
                        <p>Image</p>
                        <p>Name</p>
                        <p>Category</p>
                        <p>Price</p>
                        <p className="text-center">Action</p>
                    </div>

                    {productList.length === 0 ? (
                        <p className="text-gray-500 py-10 text-center">No products found. Add some products first.</p>
                    ) : (
                        productList.map((item) => (
                            <div key={item._id} className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-2 px-3 border rounded text-sm">
                                <img className="w-12 h-12 object-cover rounded" src={item.image[0]} alt={item.name} />
                                <p className="truncate">{item.name}</p>
                                <p className="hidden md:block text-gray-500">{item.category}</p>
                                <p className="hidden md:block">${item.price}</p>
                                <button onClick={() => removeProduct(item._id)} className="text-red-500 hover:text-red-700 text-right md:text-center font-medium cursor-pointer transition-colors">
                                    ✕ Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* ===== ORDERS TAB ===== */}
            {activeTab === 'orders' && (
                <div className="flex flex-col gap-4">
                    {orders.length === 0 ? (
                        <p className="text-gray-500 py-10 text-center">No orders yet.</p>
                    ) : (
                        orders.map((order) => (
                            <div key={order._id} className="border rounded-lg p-4">
                                {/* Order Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                                    <div className="text-sm text-gray-500">
                                        <p><span className="font-medium text-gray-700">Order ID:</span> {order._id.slice(-8)}</p>
                                        <p><span className="font-medium text-gray-700">Date:</span> {new Date(order.date).toDateString()}</p>
                                        <p><span className="font-medium text-gray-700">Payment:</span> {order.paymentMethod} — {order.payment ? '✅ Paid' : '⏳ Pending'}</p>
                                        <p><span className="font-medium text-gray-700">Total:</span> ${order.amount}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none"
                                        >
                                            <option value="Order Placed">Order Placed</option>
                                            <option value="Packing">Packing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Out for delivery">Out for delivery</option>
                                            <option value="Delivered">Delivered</option>
                                        </select>
                                    </div>
                                </div>
                                {/* Order Address */}
                                {order.address && (
                                    <div className="text-xs text-gray-500 mb-3 bg-gray-50 rounded p-2">
                                        <p className="font-medium text-gray-600 mb-1">Shipping to:</p>
                                        <p>{order.address.firstName} {order.address.lastName} — {order.address.street}, {order.address.city}, {order.address.state} {order.address.zipcode}, {order.address.country}</p>
                                        <p>Phone: {order.address.phone}</p>
                                    </div>
                                )}
                                {/* Order Items */}
                                <div className="flex flex-col gap-2">
                                    {order.items.map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm border-t pt-2">
                                            <img className="w-10 h-10 object-cover rounded" src={item.image?.[0]} alt={item.name} />
                                            <p className="flex-1">{item.name}</p>
                                            <p className="text-gray-500">Size: {item.size}</p>
                                            <p className="text-gray-500">Qty: {item.quantity}</p>
                                            <p className="font-medium">${item.price}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default Admin;
