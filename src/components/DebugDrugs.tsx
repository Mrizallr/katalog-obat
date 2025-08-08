import React from 'react';
import { useDrugs } from '../hooks/useDrugs';

export const DebugDrugs: React.FC = () => {
  const { drugs, loading, error } = useDrugs();

  console.log('Debug Drugs:', { drugs, loading, error });

  return (
    <div className="p-4 bg-yellow-100 border border-yellow-300 rounded">
      <h3 className="font-bold">Debug Info:</h3>
      <p>Loading: {loading ? 'Yes' : 'No'}</p>
      <p>Error: {error || 'None'}</p>
      <p>Drugs count: {drugs.length}</p>
      {drugs.length > 0 && (
        <div>
          <p>First drug: {drugs[0].name}</p>
        </div>
      )}
    </div>
  );
};