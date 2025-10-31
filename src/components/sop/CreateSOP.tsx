import React from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SOPHeader } from './SOPHeader';
import { SOPSteps } from './SOPSteps';
import { SOPMetadata } from './SOPMetadata';
import { SOPRoles } from './SOPRoles';
import { useSOPStore } from '../../store/sopStore';

export const CreateSOP = () => {
  const navigate = useNavigate();

  const handleSave = () => {
    // TODO: Implement save functionality
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={() => navigate('/')} 
          className="btn btn-ghost gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>
        <button onClick={handleSave} className="btn btn-primary gap-2">
          <Save className="h-4 w-4" />
          Save SOP
        </button>
      </div>

      <div className="space-y-6">
        <SOPHeader />
        <SOPMetadata />
        <SOPSteps />
        <SOPRoles />
      </div>
    </div>
  );
};