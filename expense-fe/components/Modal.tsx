import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title = "Modal", children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="w-[90%] max-w-md rounded-lg border border-neutral-700 bg-neutral-900 p-6 shadow-xl relative">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-white">{title}</h1>
          <button
            type="button"
            onClick={onClose}
            className="border border-neutral-700 px-2 rounded hover:bg-neutral-800 text-white"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
