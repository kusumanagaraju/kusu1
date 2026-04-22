import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card"
      style={{ 
        padding: '24px', 
        flex: 1, 
        minWidth: '240px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>{title}</span>
        <div style={{ 
          padding: '8px', 
          borderRadius: '8px', 
          backgroundColor: `${color}20`,
          color: color
        }}>
          <Icon size={20} />
        </div>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>
        {value}
      </div>
    </motion.div>
  );
};

export default StatCard;
