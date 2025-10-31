import React from 'react';
import { MoreVertical, FileText } from 'lucide-react';
import { useSOPStore } from '../store/sopStore';
import { format } from 'date-fns';

export const SOPList = () => {
  const { sops } = useSOPStore();

  return (
    <div className="overflow-x-auto">
      <table className="table w-full">
        <thead>
          <tr className="font-serif">
            <th>Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>Last Updated</th>
            <th>Author</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sops.map((sop) => (
            <tr key={sop.id} className="hover">
              <td className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-medium font-serif">{sop.title}</span>
              </td>
              <td className="font-serif">{sop.category}</td>
              <td>
                <span className={`badge font-serif ${
                  sop.status === 'published' ? 'badge-success' :
                  sop.status === 'draft' ? 'badge-warning' :
                  'badge-ghost'
                }`}>
                  {sop.status}
                </span>
              </td>
              <td className="font-serif">{format(new Date(sop.updatedAt), 'MMM d, yyyy')}</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="avatar">
                    <div className="w-8 rounded-full ring ring-primary ring-offset-2">
                      <img src={sop.author.avatar} alt={sop.author.name} />
                    </div>
                  </div>
                  <span className="font-serif">{sop.author.name}</span>
                </div>
              </td>
              <td>
                <div className="dropdown dropdown-end">
                  <button tabIndex={0} className="btn btn-ghost btn-sm">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                  <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-200 rounded-box w-52 border border-base-300">
                    <li><a className="font-serif">Edit</a></li>
                    <li><a className="font-serif">View History</a></li>
                    <li><a className="font-serif">Archive</a></li>
                    <li><a className="font-serif text-error">Delete</a></li>
                  </ul>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};