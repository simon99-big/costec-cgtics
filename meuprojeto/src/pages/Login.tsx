import React, { useState } from 'react';
import { Zap, Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // TODO: Implementar autenticação com Firebase
      // import { signInWithEmailAndPassword } from 'firebase/auth';
      // import { auth } from '../firebase/config';
      // await signInWithEmailAndPassword(auth, email, password);
      
      // Simulação temporária
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email && password) {
        onLogin();
      } else {
        setError('Por favor, preencha todos os campos');
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-gradient-1"></div>
        <div className="login-gradient-2"></div>
        <div className="login-gradient-3"></div>
      </div>

      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <div className="login-logo-icon">
                <Zap size={32} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="login-title">COSTEC</h1>
                <p className="login-subtitle">Coordenação de Suporte Técnico</p>
              </div>
            </div>
            <p className="login-welcome">Bem-vindo de volta</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="login-error">
                <p>{error}</p>
              </div>
            )}

            <div className="form-group-login">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <Mail size={20} strokeWidth={2} />
                <input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group-login">
              <label htmlFor="password">Senha</label>
              <div className="input-wrapper">
                <Lock size={20} strokeWidth={2} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Lembrar-me</span>
              </label>
              <a href="#" className="forgot-password">Esqueceu a senha?</a>
            </div>

            <button
              type="submit"
              className="btn-login"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <LogIn size={20} strokeWidth={2} />
                  <span>Entrar</span>
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>Não tem uma conta? <a href="#">Cadastre-se</a></p>
          </div>
        </div>

        <div className="login-info">
          <h2>Sistema de Gestão</h2>
          <p>Gerencie equipamentos, movimentações, relatórios e sua equipe técnica de forma eficiente e moderna.</p>
          <div className="login-features">
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <span>Controle de Estoque</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <span>Gestão de Equipe</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✓</div>
              <span>Relatórios Detalhados</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}