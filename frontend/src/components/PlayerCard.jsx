import React from 'react';
import { Edit2, Trash2, User } from 'lucide-react';
import { motion } from 'framer-motion';

const PlayerCard = ({ player, onEdit, onDelete }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass-card"
      style={{ 
        padding: '20px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '15px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          borderRadius: '50%', 
          backgroundColor: 'var(--glass-hover)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary)'
        }}>
          <User size={24} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '2px' }}>{player.name}</h3>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Age: {player.age}</span>
        </div>
      </div>

      <div style={{ 
        backgroundColor: 'rgba(0,0,0,0.2)', 
        borderRadius: '8px', 
        padding: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Total Score</span>
        <span style={{ color: 'var(--accent)', fontWeight: '800', fontSize: '1.2rem' }}>{player.totalScore}</span>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
        <button 
          onClick={() => onEdit(player)}
          style={{ 
            flex: 1, 
            padding: '8px', 
            borderRadius: '6px', 
            border: '1px solid var(--glass-border)',
            background: 'transparent',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = 'var(--glass-hover)'}
          onMouseOut={(e) => e.target.style.background = 'transparent'}
        >
          <Edit2 size={14} />
          <span style={{ fontSize: '0.85rem' }}>Edit</span>
        </button>
        <button 
          onClick={() => onDelete(player._id)}
          style={{ 
            flex: 1, 
            padding: '8px', 
            borderRadius: '6px', 
            border: '1px solid rgba(239, 68, 68, 0.2)',
            background: 'transparent',
            color: 'var(--error)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.1)'}
          onMouseOut={(e) => e.target.style.background = 'transparent'}
        >
          <Trash2 size={14} />
          <span style={{ fontSize: '0.85rem' }}>Delete</span>
        </button>
      </div>
    </motion.div>
  );
};

export default PlayerCard;
