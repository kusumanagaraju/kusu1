import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Users, Trophy, Target, TrendingUp, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import PlayerCard from './components/PlayerCard';
import PlayerModal from './components/PlayerModal';
import { playerService } from './services/api';

import './App.css';

function App() {
  const [players, setPlayers] = useState([]);
  const [stats, setStats] = useState({ totalPlayers: 0, totalCombinedScore: 0, averageScore: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [playersRes, statsRes] = await Promise.all([
        playerService.getAllPlayers(1, 100),
        playerService.getStats()
      ]);
      
      setPlayers(playersRes.data.players);
      setStats(statsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data from server');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAddPlayer = () => {
    setSelectedPlayer(null);
    setIsModalOpen(true);
  };

  const handleEditPlayer = (player) => {
    setSelectedPlayer(player);
    setIsModalOpen(true);
  };

  const handleDeletePlayer = async (id) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await playerService.deletePlayer(id);
        toast.success('Player deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete player');
      }
    }
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (selectedPlayer) {
        await playerService.updatePlayer(selectedPlayer._id, formData);
        toast.success('Player updated successfully');
      } else {
        await playerService.createPlayer(formData);
        toast.success('Player created successfully');
      }
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      const message = error.response?.data?.message || 'Operation failed';
      toast.error(message);
    }
  };

  const filteredPlayers = players.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="App">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-dark)',
            color: 'white',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(10px)'
          }
        }}
      />
      
      <Navbar onAddClick={handleAddPlayer} />

      <main style={{ padding: '0 20px 40px' }}>
        {/* Dashboard Section */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TrendingUp size={18} />
            TEAM DASHBOARD
          </h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <StatCard 
              title="Total Players" 
              value={stats.totalPlayers} 
              icon={Users} 
              color="#6366f1" 
            />
            <StatCard 
              title="Combined Score" 
              value={stats.totalCombinedScore} 
              icon={Trophy} 
              color="#a855f7" 
            />
            <StatCard 
              title="Average Score" 
              value={stats.averageScore?.toFixed(1) || 0} 
              icon={Target} 
              color="#06b6d4" 
            />
          </div>
        </section>

        {/* Players Section */}
        <section>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '25px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Users size={18} />
              SQUAD ROSTER
            </h2>

            <div style={{ position: 'relative', width: '300px' }}>
              <Search 
                size={18} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input 
                type="text" 
                placeholder="Search players..." 
                className="input-field"
                style={{ paddingLeft: '40px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
              <div className="shimmer" style={{ width: '100%', height: '200px', borderRadius: '16px' }}></div>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '20px' 
            }}>
              <AnimatePresence>
                {filteredPlayers.map(player => (
                  <PlayerCard 
                    key={player._id} 
                    player={player} 
                    onEdit={handleEditPlayer}
                    onDelete={handleDeletePlayer}
                  />
                ))}
              </AnimatePresence>
              
              {filteredPlayers.length === 0 && !isLoading && (
                <div style={{ 
                  gridColumn: '1 / -1', 
                  textAlign: 'center', 
                  padding: '60px', 
                  color: 'var(--text-secondary)',
                  border: '2px dashed var(--glass-border)',
                  borderRadius: '16px'
                }}>
                  <Users size={48} style={{ opacity: 0.2, marginBottom: '10px' }} />
                  <p>No players found. Time to scout some talent!</p>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <PlayerModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        player={selectedPlayer}
      />
    </div>
  );
}

export default App;
