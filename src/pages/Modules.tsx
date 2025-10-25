import React, { useEffect, useState } from 'react';
import { collection, getDocs, doc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../hooks/useAuth';

type Module = {
  id: string;
  title: string;
  description?: string;
};

const Modules: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [modules, setModules] = useState<Module[]>([]);
  const [selected, setSelected] = useState<Module | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const { user } = useAuth() || { user: null };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const snapshot = await getDocs(collection(db, 'fip_modules'));
      const items: Module[] = snapshot.docs.map(d => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          title: typeof data.title === 'string' ? data.title : '',
          description: typeof data.description === 'string' ? data.description : '',
        };
      });
      setModules(items);

      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const data = userDoc.exists() ? (userDoc.data() as Record<string, unknown>) : null;
        const modulesCompleted = Array.isArray(data?.modulesCompleted) ? (data!.modulesCompleted as unknown[]) : [];
        setCompletedIds(modulesCompleted.map(m => String(m)));
      }

      setLoading(false);
    };
    load();
  }, [user]);

  const openModule = (m: Module) => setSelected(m);

  const markCompleted = async (m: Module) => {
    if (!user) return alert('Please login to mark module complete');
    try {
      await updateDoc(doc(db, 'users', user.uid), { modulesCompleted: arrayUnion(m.id) });
      setCompletedIds(prev => prev.includes(m.id) ? prev : [...prev, m.id]);
      setSelected(null);
    } catch (err) {
      console.error('Error marking module complete', err);
      alert('Could not mark module completed');
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Faculty Induction Programme Modules</h1>
          <p>Six comprehensive modules designed to guide you through your faculty journey at VIT Chennai</p>
        </div>
      </section>

      <section className="modules-section">
        <div className="container">
          <div className="modules-header">
            <h2>Learning Modules</h2>
            <p>Complete all modules to earn your Faculty Induction Certificate</p>
          </div>

          {loading ? (
            <div id="loading-modules" className="loading">
              <div className="loader"></div>
              <p>Loading modules...</p>
            </div>
          ) : modules.length === 0 ? (
            <div id="no-modules" className="empty-state">
              <i className="fas fa-exclamation-triangle"></i>
              <h3>No modules available</h3>
              <p>Please contact support for assistance.</p>
            </div>
          ) : (
            <div id="modules-container" className="modules-grid">
              {modules.map(m => (
                <div key={m.id} className={`module-card ${completedIds.includes(m.id) ? 'completed' : ''}`} onClick={() => openModule(m)}>
                  <h4>{m.title}</h4>
                  <p>{m.description}</p>
                  <div className="module-footer">
                    <span className="module-status">{completedIds.includes(m.id) ? 'Completed' : 'Not started'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="progress-overview" id="progress-section">
        <div className="container">
          <div className="progress-card">
            <h3>Your Progress</h3>
            <div className="progress-stats">
              <div className="progress-item">
                <span className="progress-number" id="completed-count">{completedIds.length}</span>
                <span className="progress-label">Completed</span>
              </div>
              <div className="progress-item">
                <span className="progress-number" id="remaining-count">{Math.max(0, modules.length - completedIds.length)}</span>
                <span className="progress-label">Remaining</span>
              </div>
              <div className="progress-item">
                <span className="progress-number" id="progress-percentage">{modules.length ? Math.round((completedIds.length / modules.length) * 100) + '%' : '0%'}</span>
                <span className="progress-label">Complete</span>
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" id="progress-fill" style={{ width: modules.length ? `${Math.round((completedIds.length / modules.length) * 100)}%` : '0%' }}></div>
            </div>
          </div>
        </div>
      </section>
      {selected && (
        <div id="module-modal" className="modal active">
          <div className="modal-content">
            <div className="modal-header">
              <h2 id="modal-title">{selected.title}</h2>
              <button className="modal-close" onClick={() => setSelected(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p id="modal-description">{selected.description}</p>
              <div className="modal-content-placeholder">
                <i className="fas fa-play-circle"></i>
                <p>Module content will be loaded here in the full implementation</p>
              </div>
            </div>
            <div className="modal-footer">
              <button id="complete-module-btn" className="btn btn-primary" onClick={() => markCompleted(selected)}>Mark as Completed</button>
              <button id="start-module-btn" className="btn btn-secondary" onClick={() => alert('Start module - content integration pending')}>Start Module</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Modules;
