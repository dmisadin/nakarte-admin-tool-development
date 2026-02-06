import React, { useState } from 'react';
import { initialItems, ITEM_TYPES } from '../services/mockData';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import Modal from '../components/Modal';

const Items = () => {
    const [items, setItems] = useState(initialItems);
    const [activeTab, setActiveTab] = useState(ITEM_TYPES[0]);
    const [itemModal, setItemModal] = useState({
        isOpen: false,
        mode: 'add', // 'add' or 'edit'
        data: {
            id: null,
            name: '',
            price: 0,
            currency: 'coins',
            sprite: '',
            isActive: true
        }
    });

    const openAddModal = () => {
        // Calculate next ID for this category
        const currentCategoryItems = items[activeTab];
        const nextId = currentCategoryItems.length > 0
            ? Math.max(...currentCategoryItems.map(i => i.id)) + 1
            : 0;

        setItemModal({
            isOpen: true,
            mode: 'add',
            data: {
                id: nextId,
                name: '',
                price: 0,
                currency: 'coins',
                sprite: '',
                isActive: true
            }
        });
    };

    const openEditModal = (item) => {
        setItemModal({
            isOpen: true,
            mode: 'edit',
            data: { ...item }
        });
    };

    const handleSaveItem = (e) => {
        e.preventDefault();
        const currentCategoryItems = [...items[activeTab]];

        if (itemModal.mode === 'add') {
            setItems({
                ...items,
                [activeTab]: [...currentCategoryItems, { ...itemModal.data }]
            });
        } else {
            setItems({
                ...items,
                [activeTab]: currentCategoryItems.map(i => i.id === itemModal.data.id ? itemModal.data : i)
            });
        }

        setItemModal({ ...itemModal, isOpen: false });
    };

    const handleDeleteItem = (id) => {
        if (window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
            setItems({
                ...items,
                [activeTab]: items[activeTab].filter(i => i.id !== id)
            });
        }
    };

    const toggleItemStatus = (item) => {
        setItems({
            ...items,
            [activeTab]: items[activeTab].map(i =>
                i.id === item.id ? { ...i, isActive: !i.isActive } : i
            )
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Shop Items</h1>
                    <p className="text-gray-500">Manage game assets and shop availability</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-indigo-200"
                >
                    <SafeIcon icon={FiIcons.FiPlus} />
                    <span>Add New {activeTab}</span>
                </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <div className="flex space-x-8">
                    {ITEM_TYPES.map((type) => (
                        <button
                            key={type}
                            onClick={() => setActiveTab(type)}
                            className={`py-4 px-1 border-b-2 font-bold text-sm transition-all ${activeTab === type
                                    ? 'border-indigo-600 text-indigo-600'
                                    : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-300'
                                }`}
                        >
                            {type}s
                        </button>
                    ))}
                </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items[activeTab].map((item) => (
                    <div
                        key={item.id}
                        className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all group hover:shadow-xl ${!item.isActive ? 'border-gray-200 opacity-75' : 'border-gray-100'
                            }`}
                    >
                        <div className="aspect-square bg-gray-50 relative overflow-hidden flex items-center justify-center">
                            {item.sprite ? (
                                <img
                                    src={item.sprite}
                                    alt={item.name}
                                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${!item.isActive ? 'grayscale' : ''}`}
                                />
                            ) : (
                                <div className="text-gray-300">
                                    <SafeIcon icon={FiIcons.FiImage} className="text-5xl" />
                                </div>
                            )}

                            {/* Status Badge */}
                            <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${item.isActive ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                                }`}>
                                {item.isActive ? 'In Shop' : 'Disabled'}
                            </div>

                            {/* ID Badge */}
                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md">
                                ID: {item.id}
                            </div>

                            {/* Quick Actions Overlay */}
                            <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                <button
                                    onClick={() => openEditModal(item)}
                                    className="p-3 bg-white text-indigo-600 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
                                    title="Edit Item"
                                >
                                    <SafeIcon icon={FiIcons.FiEdit2} />
                                </button>
                                <button
                                    onClick={() => toggleItemStatus(item)}
                                    className={`p-3 rounded-xl transition-colors shadow-lg ${item.isActive ? 'bg-white text-orange-500 hover:bg-orange-50' : 'bg-green-500 text-white hover:bg-green-600'
                                        }`}
                                    title={item.isActive ? 'Disable' : 'Enable'}
                                >
                                    <SafeIcon icon={item.isActive ? FiIcons.FiEyeOff : FiIcons.FiEye} />
                                </button>
                                <button
                                    onClick={() => handleDeleteItem(item.id)}
                                    className="p-3 bg-white text-red-500 rounded-xl hover:bg-red-50 transition-colors shadow-lg"
                                    title="Delete Item"
                                >
                                    <SafeIcon icon={FiIcons.FiTrash2} />
                                </button>
                            </div>
                        </div>

                        <div className="p-5">
                            <h3 className="font-bold text-gray-800 text-lg mb-1">{item.name}</h3>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-bold flex items-center gap-1 ${item.currency === 'diamonds' ? 'text-blue-600' : 'text-yellow-600'
                                    }`}>
                                    {item.currency === 'diamonds' ? '💎' : '🪙'} {item.price.toLocaleString()}
                                </span>
                                <span className="text-xs text-gray-400 font-medium">• {activeTab}</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Empty State Add Button */}
                <button
                    onClick={openAddModal}
                    className="aspect-square border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50/30 transition-all group"
                >
                    <SafeIcon icon={FiIcons.FiPlus} className="text-4xl mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-sm">Add New {activeTab}</span>
                </button>
            </div>

            {/* Item Modal */}
            <Modal
                isOpen={itemModal.isOpen}
                onClose={() => setItemModal({ ...itemModal, isOpen: false })}
                title={itemModal.mode === 'add' ? `Create New ${activeTab}` : `Edit ${activeTab} (#${itemModal.data.id})`}
            >
                <form onSubmit={handleSaveItem} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Item Name</label>
                            <input
                                type="text"
                                required
                                value={itemModal.data.name}
                                onChange={(e) => setItemModal({
                                    ...itemModal,
                                    data: { ...itemModal.data, name: e.target.value }
                                })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="Enter item name..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Price</label>
                            <input
                                type="number"
                                required
                                min="0"
                                value={itemModal.data.price}
                                onChange={(e) => setItemModal({
                                    ...itemModal,
                                    data: { ...itemModal.data, price: parseInt(e.target.value) || 0 }
                                })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Currency</label>
                            <select
                                value={itemModal.data.currency}
                                onChange={(e) => setItemModal({
                                    ...itemModal,
                                    data: { ...itemModal.data, currency: e.target.value }
                                })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="coins">Coins 🪙</option>
                                <option value="diamonds">Diamonds 💎</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Sprite Image URL</label>
                            <input
                                type="url"
                                required
                                value={itemModal.data.sprite}
                                onChange={(e) => setItemModal({
                                    ...itemModal,
                                    data: { ...itemModal.data, sprite: e.target.value }
                                })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="https://images.unsplash.com/..."
                            />
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-bold text-gray-800">Available in Shop</h4>
                                <p className="text-xs text-gray-500">Enable this to make the item purchasable by players.</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setItemModal({
                                    ...itemModal,
                                    data: { ...itemModal.data, isActive: !itemModal.data.isActive }
                                })}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${itemModal.data.isActive ? 'bg-indigo-600' : 'bg-gray-300'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${itemModal.data.isActive ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                    </div>

                    {itemModal.data.sprite && (
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preview</p>
                            <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-indigo-100 shadow-inner">
                                <img src={itemModal.data.sprite} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => setItemModal({ ...itemModal, isOpen: false })}
                            className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            className="px-8 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 transition-all"
                        >
                            {itemModal.mode === 'add' ? 'Create Item' : 'Update Item'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Items;