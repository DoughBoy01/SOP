import React from 'react';

export const SOPHeader = () => {
  return (
    <div className="bg-base-200 p-6 rounded-lg border border-base-300">
      <h1 className="text-2xl font-bold font-serif mb-6">Create New SOP</h1>
      
      <div className="space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-serif">SOP Title</span>
          </label>
          <input
            type="text"
            placeholder="Enter SOP title..."
            className="input input-bordered w-full"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-serif">Description</span>
          </label>
          <textarea
            className="textarea textarea-bordered h-24"
            placeholder="Describe the purpose of this SOP..."
          />
        </div>
      </div>
    </div>
  );
};