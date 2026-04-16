'use client';

import React from "react";
import Spinner from "../spinner/spinner";

interface DeleteModalProps {
    isOpen: boolean;
    heading?: string;
    message?: React.ReactNode;
    onClose: () => void;
    onDelete: () => void;
    loading?: boolean;
}

export function DeleteConfirmation({
    isOpen,
    onClose,
    onDelete,
    loading,
    heading,
    message
}: DeleteModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-start justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">

                {/* Close Button */}
                <div className="flex justify-end pt-4 pr-4">
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                    >
                        ✕
                    </button>
                </div>


                {/* Content */}
                <div className="px-8 pb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                        {heading}
                    </h2>
                    <p className="text-gray-600 leading-relaxed small">
                        {message}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-2 mt-10 justify-end">
                        <button
                            onClick={onClose}
                            className="text-sm rounded-full border border-gray-300 hover:bg-gray-50 font-medium py-2 w-20 transition"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onDelete}
                            className="text-sm rounded-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 w-20 transition"
                        >
                            {loading ? <Spinner fill="white" /> : 'Delete'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}