import React from 'react';

export default function FormSection({ title, description, children, onSubmit }) {
    return (
        <div className="md:grid md:grid-cols-3 md:gap-6">
            <div className="md:col-span-1 flex justify-between">
                <div className="px-4 sm:px-0">
                    <h3 className="text-lg font-medium text-white">{title}</h3>
                    <p className="mt-1 text-sm text-gray-400">
                        {description}
                    </p>
                </div>
            </div>

            <div className="mt-5 md:mt-0 md:col-span-2">
                <form onSubmit={onSubmit}>
                    <div className="px-4 py-5 bg-[#1A3A2C] border border-[#2D5A43] sm:p-6 shadow sm:rounded-tl-md sm:rounded-tr-md">
                        <div className="grid grid-cols-6 gap-6">
                            {children}
                        </div>
                    </div>

                    <div className="flex items-center justify-end px-4 py-3 bg-[#132A1E] border-t border-[#2D5A43] text-right sm:px-6 shadow sm:rounded-bl-md sm:rounded-br-md">
                        {/* Actions would go here, usually injected by parent */}
                    </div>
                </form>
            </div>
        </div>
    );
}
