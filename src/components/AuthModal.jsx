import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { X, Mail, Lock } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onAuthSuccess(data.session);
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        // Supabase returns session=null if email confirmation is enabled
        if (data.session) {
          onAuthSuccess(data.session);
        } else {
          setMessage('Check your email for the confirmation link to complete registration.');
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '1rem',
      backdropFilter: 'blur(4px)'
    }} className="animate-fade-in">
      <div className="card animate-scale-in" style={{
        width: '100%',
        maxWidth: '440px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative top bar */}
        <div style={{
          height: '4px',
          background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-secondary) 100%)'
        }} />
        
        <button 
          onClick={onClose}
          className="btn btn-icon btn-ghost"
          style={{ position: 'absolute', top: '1rem', right: '1rem' }}
        >
          <X size={20} />
        </button>

        <div style={{ padding: '2.5rem' }}>
          <h2 style={{ 
            marginBottom: '0.5rem', 
            textAlign: 'center',
            fontSize: '1.75rem',
            fontWeight: 700
          }}>
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p style={{ 
            textAlign: 'center', 
            marginBottom: '2rem', 
            color: 'var(--color-text-secondary)', 
            fontSize: '0.875rem'
          }}>
            {isLogin ? 'Sign in to continue building your resume' : 'Sign up to save and download your resume'}
          </p>

          {error && (
            <div style={{ 
              backgroundColor: 'var(--color-error-bg)', 
              color: 'var(--color-error)', 
              padding: '1rem', 
              borderRadius: 'var(--radius-lg)', 
              marginBottom: '1.5rem', 
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              {error}
            </div>
          )}
          
          {message && (
            <div style={{ 
              backgroundColor: 'var(--color-success-bg)', 
              color: 'var(--color-success)', 
              padding: '1rem', 
              borderRadius: 'var(--radius-lg)', 
              marginBottom: '1.5rem', 
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="label">Email address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ 
                  position: 'absolute', 
                  left: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-tertiary)'
                }} />
                <input 
                  type="email" 
                  className="input-field"
                  style={{ paddingLeft: '3rem' }}
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="you@example.com"
                  required 
                />
              </div>
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ 
                  position: 'absolute', 
                  left: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-tertiary)'
                }} />
                <input 
                  type="password" 
                  className="input-field"
                  style={{ paddingLeft: '3rem' }}
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="••••••••"
                  required 
                  minLength={6}
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ marginTop: '0.5rem', width: '100%', padding: '0.875rem' }}
              disabled={loading}
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign in' : 'Create account')}
            </button>
          </form>

          <div style={{ 
            marginTop: '2rem', 
            textAlign: 'center', 
            fontSize: '0.875rem', 
            color: 'var(--color-text-secondary)'
          }}>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(null); setMessage(null); }}
              style={{ 
                color: 'var(--color-primary)', 
                fontWeight: 600,
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer'
              }}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
