'use client';

import Spinner from "../spinner/spinner";

interface ConfirmModalProps {
    isOpen: boolean;
    loading?: boolean;
    heading?: string;
    message?: React.ReactNode;
    onClose: () => void;
    onConfirm: () => void;
}

export function WarningConfirmation({ isOpen, loading, heading, message, onClose, onConfirm }: ConfirmModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">

                {/* Close Button */}
                <div className="flex justify-end pt-5 pr-5">
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                        <div className="w-14 h-14 bg-(--primary) rounded-full flex items-center justify-center">
                            <span className="text-white text-4xl font-light">?</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-8 pb-10 text-center">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                        {heading}
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        {message}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-10">
                        <button
                            onClick={onClose}
                            className="flex-1 border border-gray-300 hover:bg-gray-50 font-medium py-3.5 rounded-2xl transition"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={onConfirm}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 rounded-2xl transition"
                        >
                            {loading ? <Spinner fill="white" /> : 'Confirm'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}