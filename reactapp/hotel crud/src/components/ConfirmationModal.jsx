import React from 'react';
import { Trash } from 'lucide-react';

const ConfirmationModal = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl max-w-lg w-full confirmbox">
                <h2 className="text-xl font-bold mb-4 text-black">Confirm Deletion</h2>
                <p className="mb-6 text-gray-700">Are you sure you want to delete this reservation? This action cannot be undone.</p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border border-gray-200 text-black font-semibold rounded hover:bg-gray-300 transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 gap-2 flex items-center justify-center bg-red-600 text-white font-semibold rounded hover:bg-red-700 transition-colors">
                        <Trash className='' size={23} />Delete Permanently
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
