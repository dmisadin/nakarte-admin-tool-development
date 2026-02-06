import React, { useState } from 'react';
import { initialUsers, initialItems, ITEM_TYPES } from '../services/mockData';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import Modal from '../components/Modal';

const Users = () => {
    const [users, setUsers] = useState(initialUsers);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // States for adding items to user
    const [addingItemType, setAddingItemType] = useState(ITEM_TYPES[0]);
    const [selectedItemToAdd, setSelectedItemToAdd] = useState('');

    const usersPerPage = 10;

    const filteredUsers = users.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
    const currentUsers = filteredUsers.slice(
        (currentPage - 1) * usersPerPage,
        currentPage * usersPerPage
    );

    const handleUserClick = (user) => {
        setSelectedUser({ ...user });
        setIsEditMode(true);
        setAddingItemType(ITEM_TYPES[0]);
        setSelectedItemToAdd('');
    };

    const handleSaveUser = (e) => {
        e.preventDefault();
        setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u));
        setIsEditMode(false);
        setSelectedUser(null);
    };

    const handleRemoveItem = (itemIndex) => {
        const updatedItems = [...selectedUser.ownedItems];
        updatedItems.splice(itemIndex, 1);
        setSelectedUser({ ...selectedUser, ownedItems: updatedItems });
    };

    const handleAddItemToUser = () => {
        if (!selectedItemToAdd) return;

        const itemTemplate = initialItems[addingItemType].find(
            i => i.id.toString() === selectedItemToAdd
        );

        if (itemTemplate) {
            const newItem = {
                id: itemTemplate.id,
                type: addingItemType,
                name: itemTemplate.name
            };

            setSelectedUser({
                ...selectedUser,
                ownedItems: [...selectedUser.ownedItems, newItem]
            });
            setSelectedItemToAdd('');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Users Management</h1>
                    <p className="text-gray-500">Manage player accounts and inventories</p>
                </div>

                <div className="relative w-full md:w-64">
                    <SafeIcon icon={FiIcons.FiSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">ID</th>
                                <th className="px-6 py-4 font-medium">Username</th>
                                <th className="px-6 py-4 font-medium">Currency</th>
                                <th className="px-6 py-4 font-medium">Inventory</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {currentUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    onClick={() => handleUserClick(user)}
                                    className="hover:bg-indigo-50/50 cursor-pointer transition-colors group"
                                >
                                    <td className="px-6 py-4 text-gray-500">#{user.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                                                {user.username.slice(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-800">{user.username}</div>
                                                <div className="text-xs text-gray-400">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col text-sm">
                                            <span className="text-yellow-600 font-medium">🪙 {user.coins}</span>
                                            <span className="text-blue-500 font-medium">💎 {user.diamonds}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
                                            {user.ownedItems.length} items
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.isBanned ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                Banned
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Active
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">
                                            Manage
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing <span className="font-medium">{filteredUsers.length > 0 ? (currentPage - 1) * usersPerPage + 1 : 0}</span> to <span className="font-medium">{Math.min(currentPage * usersPerPage, filteredUsers.length)}</span> of <span className="font-medium">{filteredUsers.length}</span> results
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isEditMode && selectedUser}
                onClose={() => { setIsEditMode(false); setSelectedUser(null); }}
                title={`Profile: ${selectedUser?.username}`}
            >
                {selectedUser && (
                    <div className="space-y-8">
                        <form onSubmit={handleSaveUser} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email (Locked)</label>
                                    <input
                                        type="email"
                                        value={selectedUser.email}
                                        disabled
                                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                                    <input
                                        type="text"
                                        value={selectedUser.username}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, username: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Coins 🪙</label>
                                    <input
                                        type="number"
                                        value={selectedUser.coins}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, coins: parseInt(e.target.value) || 0 })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Diamonds 💎</label>
                                    <input
                                        type="number"
                                        value={selectedUser.diamonds}
                                        onChange={(e) => setSelectedUser({ ...selectedUser, diamonds: parseInt(e.target.value) || 0 })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg border border-orange-100">
                                <input
                                    type="checkbox"
                                    id="userBanned"
                                    checked={selectedUser.isBanned}
                                    onChange={(e) => setSelectedUser({ ...selectedUser, isBanned: e.target.checked })}
                                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                                />
                                <label htmlFor="userBanned" className="text-sm font-medium text-orange-800">
                                    Account Restriction (Banned)
                                </label>
                            </div>

                            {/* Inventory Management Section */}
                            <div className="border-t border-gray-100 pt-6">
                                <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <SafeIcon icon={FiIcons.FiPackage} className="text-indigo-600" />
                                    Player Inventory
                                </h4>

                                {/* Add Item Subsection */}
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4">
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Add New Item</p>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <select
                                            value={addingItemType}
                                            onChange={(e) => {
                                                setAddingItemType(e.target.value);
                                                setSelectedItemToAdd('');
                                            }}
                                            className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                        >
                                            {ITEM_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                        </select>

                                        <select
                                            value={selectedItemToAdd}
                                            onChange={(e) => setSelectedItemToAdd(e.target.value)}
                                            className="flex-[2] px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                        >
                                            <option value="">Select an item...</option>
                                            {initialItems[addingItemType].map(item => (
                                                <option key={item.id} value={item.id}>{item.name}</option>
                                            ))}
                                        </select>

                                        <button
                                            type="button"
                                            onClick={handleAddItemToUser}
                                            disabled={!selectedItemToAdd}
                                            className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Add
                                        </button>
                                    </div>
                                </div>

                                {/* Current Items List */}
                                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                    {selectedUser.ownedItems.length > 0 ? (
                                        selectedUser.ownedItems.map((item, idx) => (
                                            <div key={`${item.type}-${item.id}-${idx}`} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg shadow-sm group">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400">
                                                        <SafeIcon icon={
                                                            item.type === 'Avatar' ? FiIcons.FiUser :
                                                                item.type === 'Emote' ? FiIcons.FiSmile :
                                                                    item.type === 'Table' ? FiIcons.FiGrid : FiIcons.FiLayers
                                                        } />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-800">{item.name}</p>
                                                        <p className="text-xs text-gray-500">{item.type}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveItem(idx)}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                                    title="Remove from player"
                                                >
                                                    <SafeIcon icon={FiIcons.FiTrash2} />
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                            <p className="text-sm text-gray-400">Inventory is empty</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={() => { setIsEditMode(false); setSelectedUser(null); }}
                                    className="px-6 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-md transition-colors"
                                >
                                    Save All Changes
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Users;