import React from 'react';
import { Trophy, Users, BarChart2, Plus } from 'lucide-react';

const Navbar = ({ onAddClick }) => {
  return (
    <nav className="glass-panel" style={{ 
      margin: '20px', 
      padding: '15px 30px', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'sticky',
      top: '20px',
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          padding: '8px',
          borderRadius: '10px',
          display: 'flex'
        }}>
          <Trophy size={24} color="white" />
        </div>
        <h1 style={{ 
          fontSize: '1.5rem', 
          fontWeight: '800', 
          background: 'linear-gradient(to right, #fff, #94a3b8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>
          SAIT CRICKET
        </h1>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <button 
          onClick={onAddClick}
          className="btn-primary"
        >
          <Plus size={18} />
          <span>Add Player</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
