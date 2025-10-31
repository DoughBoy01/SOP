import React from 'react';
import { Shield } from 'lucide-react';

const roles = [
  { id: 'admin', label: 'Administrators' },
  { id: 'manager', label: 'Managers' },
  { id: 'employee', label: 'Employees' },
  { id: 'contractor', label: 'Contractors' },
];

const permissions = [
  { id: 'view', label: 'View' },
  { id: 'edit', label: 'Edit' },
  { id: 'delete', label: 'Delete' },
];

export const SOPRoles = () => {
  return (
    <div className="bg-base-200 p-6 rounded-lg border border-base-300">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="h-5 w-5" />
        <h2 className="text-xl font-serif font-semibold">Roles & Permissions</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="font-serif">
              <th>Role</th>
              {permissions.map(permission => (
                <th key={permission.id}>{permission.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.id}>
                <td className="font-serif">{role.label}</td>
                {permissions.map(permission => (
                  <td key={`${role.id}-${permission.id}`}>
                    <input type="checkbox" className="checkbox" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};