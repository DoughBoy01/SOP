import React from 'react';
import { Tag, X } from 'lucide-react';

const categories = [
  'Customer Service',
  'Sales',
  'Marketing',
  'Operations',
  'Human Resources',
  'Finance',
  'IT',
  'Legal',
];

export const SOPMetadata = () => {
  const [tags, setTags] = React.useState<string[]>([]);
  const [inputValue, setInputValue] = React.useState('');

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      setTags([...tags, inputValue.trim()]);
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="bg-base-200 p-6 rounded-lg border border-base-300">
      <h2 className="text-xl font-serif font-semibold mb-4">Categories & Tags</h2>
      
      <div className="space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-serif">Category</span>
          </label>
          <select className="select select-bordered w-full">
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-serif">Tags</span>
          </label>
          <div className="flex flex-wrap gap-2 p-2 bg-base-100 rounded-lg border border-base-300 min-h-[2.5rem]">
            {tags.map(tag => (
              <span key={tag} className="badge badge-primary gap-1">
                <Tag className="h-3 w-3" />
                {tag}
                <button onClick={() => removeTag(tag)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="Type and press Enter to add tags..."
              className="input input-ghost input-sm flex-grow min-w-[200px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};