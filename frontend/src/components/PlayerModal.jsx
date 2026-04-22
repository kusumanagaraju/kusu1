import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PlayerModal = ({ isOpen, onClose, onSubmit, player }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    totalScore: 0
  });

  useEffect(() => {
    if (player) {
      setFormData({
        name: player.name,
        age: player.age,
        totalScore: player.totalScore
      });
    } else {
      setFormData({
        name: '',
        age: '',
        totalScore: 0
      });
    }
  }, [player, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'name' ? value : Number(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          backgroundColor: 'rgba(0,0,0,0.7)', 
          backdropFilter: 'blur(5px)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          zIndex: 1000
        }}
        onClick={onClose}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="glass-panel"
          style={{ 
            width: '90%', 
            maxWidth: '500px', 
            padding: '30px',
            position: 'relative',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}
          onClick={e => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            style={{ 
              position: 'absolute', 
              top: '20px', 
              right: '20px', 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            <X size={24} />
          </button>

          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '25px', color: 'white' }}>
            {player ? 'Edit Player' : 'Add New Player'}
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Player Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter player name"
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Age</label>
                <input 
                  type="number" 
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Age"
                  min="10"
                  max="60"
                  required
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Score</label>
                <input 
                  type="number" 
                  name="totalScore"
                  value={formData.totalScore}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Score"
                  min="0"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '14px' }}
            >
              {player ? 'Update Player' : 'Create Player'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PlayerModal;
