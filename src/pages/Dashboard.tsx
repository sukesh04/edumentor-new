import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { collection, getDocs, doc, getDoc, addDoc, serverTimestamp, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

type Reflection = { id?: string; moduleId: string; text: string; createdAt?: unknown };

const Dashboard: React.FC = () => {
  const { user } = useAuth() || { user: null };
  const [loading, setLoading] = useState(true);
  const [modulesCount, setModulesCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [modules, setModules] = useState<{ id: string; title?: string }[]>([]);
  const chartRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const modulesSnap = await getDocs(collection(db, 'fip_modules'));
      const mods = modulesSnap.docs.map(d => {
        const data = d.data() as Record<string, unknown>;
        return { id: d.id, title: typeof data.title === 'string' ? data.title : undefined };
      });
      setModules(mods);
      setModulesCount(mods.length);

      if (!user) {
        setLoading(false);
        return;
      }

      const userDoc = await getDoc(doc(db, 'users', user.uid));
  const userData = userDoc.exists() ? (userDoc.data() as Record<string, unknown>) : null;
  const completed = Array.isArray(userData?.modulesCompleted) ? (userData!.modulesCompleted as unknown[]) : [];
      setCompletedCount(completed.length);

      // reflections
      const reflectionsQ = query(collection(db, 'reflections'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const reflSnap = await getDocs(reflectionsQ);
      setReflections(reflSnap.docs.map(d => {
        const data = d.data() as Record<string, unknown>;
        return { id: d.id, moduleId: typeof data.moduleId === 'string' ? data.moduleId : '', text: typeof data.text === 'string' ? data.text : '', createdAt: data.createdAt };
      }));

      setLoading(false);
    };
    load();
  }, [user]);

  // Chart rendering intentionally omitted when chart.js is not installed.

  const handleReflectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const moduleId = (form.elements.namedItem('reflection-module') as HTMLSelectElement).value;
    const text = (form.elements.namedItem('reflection-text') as HTMLTextAreaElement).value;
    if (!user) return alert('Please login to add a reflection');
    try {
      await addDoc(collection(db, 'reflections'), { userId: user.uid, moduleId, text, createdAt: serverTimestamp() });
      // optimistic prepend
      setReflections(prev => [{ moduleId, text, createdAt: new Date() }, ...prev]);
      form.reset();
    } catch (err) {
      console.error(err);
      alert('Could not add reflection');
    }
  };

  return (
    <div>
      <section className="dashboard">
        <div className="container">
          {loading ? (
            <div id="dashboard-loading" className="loading">
              <div className="loader"></div>
              <p>Loading your dashboard...</p>
            </div>
          ) : (
            <>
              <div id="not-authenticated" className="auth-required" style={{ display: user ? 'none' : 'block' }}>
            <div className="auth-card">
              <i className="fas fa-lock"></i>
              <h2>Authentication Required</h2>
              <p>Please log in to access your dashboard</p>
              <a href="/login" className="btn btn-primary">Login</a>
            </div>
          </div>
              <div id="dashboard-content" style={{ display: user ? 'block' : 'none' }}>
            <div className="dashboard-header">
              <div className="welcome-card">
                <h1>Welcome back, <span id="user-name">Faculty Member</span>!</h1>
                <p>Track your progress through the Faculty Induction Programme</p>
              </div>
            </div>

            <div className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-icon"><i className="fas fa-check-circle"></i></div>
                <div className="stat-content"><h3 id="completed-modules">{completedCount}</h3><p>Modules Completed</p></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><i className="fas fa-clock"></i></div>
                <div className="stat-content"><h3 id="remaining-modules">{Math.max(0, modulesCount - completedCount)}</h3><p>Modules Remaining</p></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><i className="fas fa-percentage"></i></div>
                <div className="stat-content"><h3 id="completion-percentage">{modulesCount ? Math.round((completedCount / modulesCount) * 100) + '%' : '0%'}</h3><p>Overall Progress</p></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><i className="fas fa-trophy"></i></div>
                <div className="stat-content"><h3 id="badges-earned">0</h3><p>Badges Earned</p></div>
              </div>
            </div>

            <div className="chart-section">
              <div className="chart-card">
                <h3>Progress Overview</h3>
                <div className="chart-container">
                  <canvas id="progressChart" ref={chartRef}></canvas>
                </div>
              </div>
            </div>

            <div className="reflection-section">
              <div className="reflection-card">
                <h3>Add a Reflection</h3>
                <form id="reflection-form" onSubmit={handleReflectionSubmit}>
                  <div className="form-group">
                    <label htmlFor="reflection-module">Select Module:</label>
                    <select id="reflection-module" name="reflection-module" required>
                      <option value="">Choose a module...</option>
                      {modules.map(m => (
                        <option key={m.id} value={m.id}>{m.title || m.id}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="reflection-text">Your Reflection:</label>
                    <textarea id="reflection-text" rows={4} placeholder="Share your thoughts, insights, or questions about this module..." required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Add Reflection</button>
                </form>
              </div>
            </div>

            <div className="reflections-section">
              <div className="reflections-card">
                <h3>Your Recent Reflections</h3>
                <div id="reflections-list" className="reflections-list">
                  {reflections.length === 0 ? (
                    <div id="no-reflections" className="empty-state"><i className="fas fa-lightbulb"></i><p>No reflections yet. Add your first reflection above!</p></div>
                  ) : (
                    reflections.map((r, i) => (
                      <div key={i} className="reflection-item">
                        <div className="reflection-meta">
                          <strong>{modules.find(m => m.id === r.moduleId)?.title || r.moduleId}</strong>
                          <span className="reflection-date">{
                            (() => {
                              const c = r.createdAt as unknown;
                              if (!c) return '';
                              if (typeof c === 'object' && c !== null && 'toDate' in c) {
                                const maybe = c as { toDate?: unknown };
                                if (typeof maybe.toDate === 'function') {
                                  try {
                                    return (maybe.toDate as () => Date)().toLocaleString();
                                  } catch {
                                    // fallthrough
                                  }
                                }
                              }
                              if (typeof c === 'number' || typeof c === 'string') return new Date(c as number | string).toLocaleString();
                              return '';
                            })()
                          }</span>
                        </div>
                        <p className="reflection-text">{r.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="achievements-section">
              <div className="achievements-card">
                <h3>Your Achievements</h3>
                <div id="badges-container" className="badges-grid"></div>
                <div id="no-badges" className="empty-state"><i className="fas fa-medal"></i><p>Complete modules to earn achievement badges!</p></div>
              </div>
            </div>
          </div>
          </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
