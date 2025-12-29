import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ArrowLeftRight, FileText, Plus, Edit2, Trash2, Search, Download, X, BookOpen, Link as LinkIcon, Users, CheckCircle, XCircle, Play, Zap, TrendingUp, Activity, Menu, LogOut } from 'lucide-react';
import Login from './Login';

export default function index() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [paginaAtual, setPaginaAtual] = useState('dashboard');
  const [equipamentos, setEquipamentos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [tutoriais, setTutoriais] = useState([]);
  const [links, setLinks] = useState([]);
  const [tecnicos, setTecnicos] = useState([]);
  const [modalAberto, setModalAberto] = useState(null);
  const [equipamentoEditando, setEquipamentoEditando] = useState(null);
  const [itemEditando, setItemEditando] = useState(null);
  const [busca, setBusca] = useState('');
  const [filtroData, setFiltroData] = useState({ inicio: '', fim: '' });
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  useEffect(() => {
    // Verificar se usuário está autenticado
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const eqSalvos = localStorage.getItem('equipamentos_costec');
      const movSalvas = localStorage.getItem('movimentacoes_costec');
      const tutSalvos = localStorage.getItem('tutoriais_costec');
      const linksSalvos = localStorage.getItem('links_costec');
      const tecSalvos = localStorage.getItem('tecnicos_costec');
      
      if (eqSalvos) setEquipamentos(JSON.parse(eqSalvos));
      if (movSalvas) setMovimentacoes(JSON.parse(movSalvas));
      if (tutSalvos) setTutoriais(JSON.parse(tutSalvos));
      if (linksSalvos) setLinks(JSON.parse(linksSalvos));
      if (tecSalvos) setTecnicos(JSON.parse(tecSalvos));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('equipamentos_costec', JSON.stringify(equipamentos));
  }, [equipamentos]);

  useEffect(() => {
    localStorage.setItem('movimentacoes_costec', JSON.stringify(movimentacoes));
  }, [movimentacoes]);

  useEffect(() => {
    localStorage.setItem('tutoriais_costec', JSON.stringify(tutoriais));
  }, [tutoriais]);

  useEffect(() => {
    localStorage.setItem('links_costec', JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem('tecnicos_costec', JSON.stringify(tecnicos));
  }, [tecnicos]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    // TODO: Implementar logout do Firebase
    // import { signOut } from 'firebase/auth';
    // import { auth } from '../firebase/config';
    // await signOut(auth);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const Sidebar = () => {
    const menuItems = [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'estoque', icon: Package, label: 'Estoque' },
      { id: 'movimentacoes', icon: ArrowLeftRight, label: 'Movimentações' },
      { id: 'relatorios', icon: FileText, label: 'Relatórios' },
      { id: 'tutoriais', icon: BookOpen, label: 'Tutoriais' },
      { id: 'links', icon: LinkIcon, label: 'Links' },
      { id: 'tecnicos', icon: Users, label: 'Técnicos' }
    ];

    return (
      <>
        <button 
          className="menu-mobile-toggle"
          onClick={() => setMenuMobileAberto(!menuMobileAberto)}
        >
          <Menu size={24} />
        </button>
        
        <div className={`sidebar ${menuMobileAberto ? 'mobile-open' : ''}`}>
          <div className="sidebar-overlay" onClick={() => setMenuMobileAberto(false)}></div>
          <div className="sidebar-content">
            <div className="logo-sidebar">
              <div className="logo-icon">
                <Zap size={28} strokeWidth={2.5} />
              </div>
              <div className="logo-costec">COSTEC</div>
              <div className="logo-subtitle">Coordenação de Suporte Técnico</div>
            </div>
            <nav className="nav-vertical">
              {menuItems.map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`nav-item-vertical ${paginaAtual === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setPaginaAtual(item.id);
                      setMenuMobileAberto(false);
                    }}
                  >
                    <Icon size={20} strokeWidth={2} />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </nav>
            <div className="sidebar-footer">
              <button className="btn-logout" onClick={handleLogout}>
                <LogOut size={20} strokeWidth={2} />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  };

  const Dashboard = () => {
    const totalEquipamentos = equipamentos.reduce((sum, eq) => sum + eq.quantidade, 0);
    const tiposCadastrados = equipamentos.length;
    const mesAtual = new Date().getMonth();
    const movimentacoesMes = movimentacoes.filter(m => 
      new Date(m.data).getMonth() === mesAtual
    ).length;
    const tecnicosDisponiveis = tecnicos.filter(t => t.disponivel).length;

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Dashboard</h1>
            <p className="page-subtitle">Visão geral do sistema</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card card-animated">
            <div className="stat-header">
              <div className="stat-icon-wrapper blue">
                <Package size={24} strokeWidth={2} />
              </div>
              <div className="stat-trend positive">
                <TrendingUp size={16} />
                <span>+12%</span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Total de Equipamentos</h3>
              <div className="stat-value">{totalEquipamentos}</div>
              <p className="stat-description">Unidades em estoque</p>
            </div>
          </div>

          <div className="stat-card card-animated">
            <div className="stat-header">
              <div className="stat-icon-wrapper purple">
                <LayoutDashboard size={24} strokeWidth={2} />
              </div>
              <div className="stat-trend positive">
                <TrendingUp size={16} />
                <span>+8%</span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Tipos Cadastrados</h3>
              <div className="stat-value">{tiposCadastrados}</div>
              <p className="stat-description">Categorias ativas</p>
            </div>
          </div>

          <div className="stat-card card-animated">
            <div className="stat-header">
              <div className="stat-icon-wrapper green">
                <Activity size={24} strokeWidth={2} />
              </div>
              <div className="stat-trend positive">
                <TrendingUp size={16} />
                <span>+15%</span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Movimentações</h3>
              <div className="stat-value">{movimentacoesMes}</div>
              <p className="stat-description">Este mês</p>
            </div>
          </div>

          <div className="stat-card card-animated">
            <div className="stat-header">
              <div className="stat-icon-wrapper orange">
                <Users size={24} strokeWidth={2} />
              </div>
              <div className="stat-trend neutral">
                <Activity size={16} />
                <span>Online</span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Técnicos Disponíveis</h3>
              <div className="stat-value">{tecnicosDisponiveis}<span className="stat-total">/{tecnicos.length}</span></div>
              <p className="stat-description">Equipe ativa</p>
            </div>
          </div>
        </div>

        <div className="chart-container card-animated">
          <div className="chart-header">
            <h2>Equipamentos por Tipo</h2>
            <p className="chart-subtitle">Distribuição do estoque</p>
          </div>
          {equipamentos.length === 0 ? (
            <div className="empty-state">
              <Package size={48} strokeWidth={1.5} />
              <p>Adicione equipamentos para visualizar o gráfico</p>
            </div>
          ) : (
            <div className="chart-bars">
              {equipamentos.map(eq => {
                const maxQuant = Math.max(...equipamentos.map(e => e.quantidade));
                const largura = (eq.quantidade / maxQuant) * 100;
                return (
                  <div key={eq.id} className="chart-bar">
                    <div className="chart-label">
                      <span className="chart-name">{eq.tipo} <span className="chart-category">· {eq.categoria}</span></span>
                      <span className="chart-value">{eq.quantidade}</span>
                    </div>
                    <div className="chart-progress">
                      <div className="chart-fill" style={{width: `${largura}%`}}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const Estoque = () => {
    const equipamentosFiltrados = equipamentos.filter(eq =>
      eq.tipo.toLowerCase().includes(busca.toLowerCase()) ||
      eq.categoria.toLowerCase().includes(busca.toLowerCase())
    );

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Gerenciar Estoque</h1>
            <p className="page-subtitle">Controle de equipamentos</p>
          </div>
        </div>

        <div className="page-actions">
          <button className="btn-primary" onClick={() => setModalAberto('equipamento')}>
            <Plus size={18} strokeWidth={2} />
            <span>Adicionar Equipamento</span>
          </button>
          <div className="search-box">
            <Search size={18} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar equipamento..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container card-animated">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Categoria</th>
                <th>Quantidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {equipamentosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="empty-state-table">
                      <Package size={32} strokeWidth={1.5} />
                      <p>Nenhum equipamento encontrado</p>
                    </div>
                  </td>
                </tr>
              ) : (
                equipamentosFiltrados.map(eq => (
                  <tr key={eq.id}>
                    <td><span className="table-primary">{eq.tipo}</span></td>
                    <td>{eq.categoria}</td>
                    <td><span className="badge-quantity">{eq.quantidade} un.</span></td>
                    <td>
                      <div className="table-actions">
                        <button className="btn-icon" onClick={() => {
                          setEquipamentoEditando(eq);
                          setModalAberto('equipamento');
                        }}>
                          <Edit2 size={16} strokeWidth={2} />
                        </button>
                        <button className="btn-icon danger" onClick={() => {
                          if (window.confirm('Tem certeza que deseja excluir?')) {
                            setEquipamentos(equipamentos.filter(e => e.id !== eq.id));
                          }
                        }}>
                          <Trash2 size={16} strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const Movimentacoes = () => {
    const movimentacoesFiltradas = movimentacoes.filter(mov =>
      mov.equipamentoNome.toLowerCase().includes(busca.toLowerCase()) ||
      mov.setor.toLowerCase().includes(busca.toLowerCase()) ||
      mov.responsavel.toLowerCase().includes(busca.toLowerCase())
    ).sort((a, b) => new Date(b.data) - new Date(a.data));

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Movimentações</h1>
            <p className="page-subtitle">Histórico de entradas e saídas</p>
          </div>
        </div>

        <div className="page-actions">
          <button className="btn-primary" onClick={() => setModalAberto('movimentacao')}>
            <Plus size={18} strokeWidth={2} />
            <span>Nova Movimentação</span>
          </button>
          <div className="search-box">
            <Search size={18} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar movimentação..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container card-animated">
          <table>
            <thead>
              <tr>
                <th>Data/Hora</th>
                <th>Tipo</th>
                <th>Equipamento</th>
                <th>Quantidade</th>
                <th>Setor</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {movimentacoesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state-table">
                      <ArrowLeftRight size={32} strokeWidth={1.5} />
                      <p>Nenhuma movimentação encontrada</p>
                    </div>
                  </td>
                </tr>
              ) : (
                movimentacoesFiltradas.map(mov => {
                  const data = new Date(mov.data);
                  return (
                    <tr key={mov.id}>
                      <td>{data.toLocaleDateString('pt-BR')} {data.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</td>
                      <td><span className={`badge ${mov.tipo}`}>{mov.tipo === 'entrada' ? 'Entrada' : 'Saída'}</span></td>
                      <td>{mov.equipamentoNome}</td>
                      <td><span className="badge-quantity">{mov.quantidade} un.</span></td>
                      <td>{mov.setor}</td>
                      <td>{mov.responsavel}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const Relatorios = () => {
    const movimentacoesFiltradas = movimentacoes.filter(m => {
      if (!filtroData.inicio || !filtroData.fim) return true;
      const data = new Date(m.data);
      const inicio = new Date(filtroData.inicio + 'T00:00:00');
      const fim = new Date(filtroData.fim + 'T23:59:59');
      return data >= inicio && data <= fim;
    });

    const entradas = movimentacoesFiltradas.filter(m => m.tipo === 'entrada');
    const saidas = movimentacoesFiltradas.filter(m => m.tipo === 'saida');

    const exportarCSV = () => {
      let csv = 'Data,Tipo,Equipamento,Quantidade,Setor,Responsavel\n';
      movimentacoesFiltradas.forEach(mov => {
        const data = new Date(mov.data);
        csv += `"${data.toLocaleDateString('pt-BR')} ${data.toLocaleTimeString('pt-BR')}","${mov.tipo}","${mov.equipamentoNome}","${mov.quantidade}","${mov.setor}","${mov.responsavel}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'relatorio_movimentacoes.csv';
      link.click();
    };

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Relatórios</h1>
            <p className="page-subtitle">Análise de movimentações</p>
          </div>
        </div>

        <div className="filter-card card-animated">
          <div className="filter-header">
            <h3>Filtrar por Período</h3>
          </div>
          <div className="filter-content">
            <div className="filter-inputs">
              <div className="input-group">
                <label>Data Inicial</label>
                <input
                  type="date"
                  value={filtroData.inicio}
                  onChange={(e) => setFiltroData({...filtroData, inicio: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>Data Final</label>
                <input
                  type="date"
                  value={filtroData.fim}
                  onChange={(e) => setFiltroData({...filtroData, fim: e.target.value})}
                />
              </div>
            </div>
            <button className="btn-secondary" onClick={exportarCSV}>
              <Download size={18} strokeWidth={2} />
              <span>Exportar CSV</span>
            </button>
          </div>
        </div>

        <div className="stats-grid-small">
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small blue">
              <FileText size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Total</h4>
              <div className="stat-value-small">{movimentacoesFiltradas.length}</div>
            </div>
          </div>
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small green">
              <TrendingUp size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Entradas</h4>
              <div className="stat-value-small">{entradas.length}</div>
            </div>
          </div>
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small orange">
              <Activity size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Saídas</h4>
              <div className="stat-value-small">{saidas.length}</div>
            </div>
          </div>
        </div>

        <div className="table-container card-animated">
          <table>
            <thead>
              <tr>
                <th>Data/Hora</th>
                <th>Tipo</th>
                <th>Equipamento</th>
                <th>Quantidade</th>
                <th>Setor</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {movimentacoesFiltradas.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state-table">
                      <FileText size={32} strokeWidth={1.5} />
                      <p>Nenhuma movimentação no período</p>
                    </div>
                  </td>
                </tr>
              ) : (
                movimentacoesFiltradas.map(mov => {
                  const data = new Date(mov.data);
                  return (
                    <tr key={mov.id}>
                      <td>{data.toLocaleDateString('pt-BR')} {data.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</td>
                      <td><span className={`badge ${mov.tipo}`}>{mov.tipo === 'entrada' ? 'Entrada' : 'Saída'}</span></td>
                      <td>{mov.equipamentoNome}</td>
                      <td><span className="badge-quantity">{mov.quantidade} un.</span></td>
                      <td>{mov.setor}</td>
                      <td>{mov.responsavel}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const Tutoriais = () => {
    const tutoriaisFiltrados = tutoriais.filter(tut =>
      tut.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      tut.descricao.toLowerCase().includes(busca.toLowerCase())
    );

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Tutoriais</h1>
            <p className="page-subtitle">Guias e documentação</p>
          </div>
        </div>

        <div className="page-actions">
          <button className="btn-primary" onClick={() => setModalAberto('tutorial')}>
            <Plus size={18} strokeWidth={2} />
            <span>Adicionar Tutorial</span>
          </button>
          <div className="search-box">
            <Search size={18} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar tutorial..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        {tutoriaisFiltrados.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={48} strokeWidth={1.5} />
            <p>Nenhum tutorial cadastrado</p>
          </div>
        ) : (
          <div className="cards-grid">
            {tutoriaisFiltrados.map(tut => (
              <div key={tut.id} className="content-card card-animated">
                <div className="card-header">
                  <h3>{tut.titulo}</h3>
                  <div className="card-actions">
                    <button className="btn-icon-small" onClick={() => {
                      setItemEditando(tut);
                      setModalAberto('tutorial');
                    }}>
                      <Edit2 size={16} strokeWidth={2} />
                    </button>
                    <button className="btn-icon-small danger" onClick={() => {
                      if (window.confirm('Excluir tutorial?')) {
                        setTutoriais(tutoriais.filter(t => t.id !== tut.id));
                      }
                    }}>
                      <Trash2 size={16} strokeWidth={2} />
                    </button>
                  </div>
                </div>
                <p className="card-description">{tut.descricao}</p>
                {tut.videoUrl && (
                  <a href={tut.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-link">
                    <Play size={16} strokeWidth={2} />
                    <span>Assistir Vídeo</span>
                  </a>
                )}
                {tut.passos && tut.passos.length > 0 && (
                  <div className="steps-container">
                    <h4>Passos:</h4>
                    <ol>
                      {tut.passos.map((passo, idx) => (
                        <li key={idx}>{passo}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const LinksUteis = () => {
    const linksFiltrados = links.filter(link =>
      link.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      link.categoria.toLowerCase().includes(busca.toLowerCase())
    );

    const categorias = [...new Set(links.map(l => l.categoria))];

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Links Úteis</h1>
            <p className="page-subtitle">Recursos e ferramentas</p>
          </div>
        </div>

        <div className="page-actions">
          <button className="btn-primary" onClick={() => setModalAberto('link')}>
            <Plus size={18} strokeWidth={2} />
            <span>Adicionar Link</span>
          </button>
          <div className="search-box">
            <Search size={18} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar link..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        {linksFiltrados.length === 0 ? (
          <div className="empty-state">
            <LinkIcon size={48} strokeWidth={1.5} />
            <p>Nenhum link cadastrado</p>
          </div>
        ) : (
          <div>
            {categorias.map(categoria => {
              const linksCategoria = linksFiltrados.filter(l => l.categoria === categoria);
              if (linksCategoria.length === 0) return null;
              
              return (
                <div key={categoria} className="category-section">
                  <h2 className="category-title">{categoria}</h2>
                  <div className="cards-grid">
                    {linksCategoria.map(link => (
                      <div key={link.id} className="content-card card-animated">
                        <div className="card-header">
                          <h3>{link.titulo}</h3>
                          <div className="card-actions">
                            <button className="btn-icon-small" onClick={() => {
                              setItemEditando(link);
                              setModalAberto('link');
                            }}>
                              <Edit2 size={16} strokeWidth={2} />
                            </button>
                            <button className="btn-icon-small danger" onClick={() => {
                              if (window.confirm('Excluir link?')) {
                                setLinks(links.filter(l => l.id !== link.id));
                              }
                            }}>
                              <Trash2 size={16} strokeWidth={2} />
                            </button>
                          </div>
                        </div>
                        {link.descricao && <p className="card-description">{link.descricao}</p>}
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn-link">
                          <LinkIcon size={16} strokeWidth={2} />
                          <span>Acessar Site</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const Tecnicos = () => {
    const tecnicosFiltrados = tecnicos.filter(tec =>
      tec.nome.toLowerCase().includes(busca.toLowerCase()) ||
      tec.nivel.toLowerCase().includes(busca.toLowerCase())
    );

    const auxiliares = tecnicosFiltrados.filter(t => t.nivel === 'Auxiliar');
    const n1 = tecnicosFiltrados.filter(t => t.nivel === 'N1');
    const n2 = tecnicosFiltrados.filter(t => t.nivel === 'N2');

    const renderTecnicos = (lista, titulo) => {
      if (lista.length === 0) return null;
      
      const disponiveis = lista.filter(t => t.disponivel);
      const indisponiveis = lista.filter(t => !t.disponivel);

      return (
        <div className="tech-section">
          <h2 className="section-title">{titulo}</h2>
          
          {disponiveis.length > 0 && (
            <div className="tech-group">
              <h3 className="tech-group-title available">Disponíveis</h3>
              <div className="tech-grid">
                {disponiveis.map(tec => (
                  <div key={tec.id} className="tech-card available card-animated">
                    <div className="tech-header">
                      <div className="tech-status">
                        <CheckCircle size={20} strokeWidth={2} />
                        <span>Disponível</span>
                      </div>
                      <div className="card-actions">
                        <button className="btn-icon-small" onClick={() => {
                          setTecnicos(tecnicos.map(t => 
                            t.id === tec.id ? {...t, disponivel: false} : t
                          ));
                        }}>
                          <XCircle size={16} strokeWidth={2} />
                        </button>
                        <button className="btn-icon-small" onClick={() => {
                          setItemEditando(tec);
                          setModalAberto('tecnico');
                        }}>
                          <Edit2 size={16} strokeWidth={2} />
                        </button>
                        <button className="btn-icon-small danger" onClick={() => {
                          if (window.confirm('Excluir?')) {
                            setTecnicos(tecnicos.filter(t => t.id !== tec.id));
                          }
                        }}>
                          <Trash2 size={16} strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                    <h3 className="tech-name">{tec.nome}</h3>
                    <div className="tech-info">
                      <p><strong>Nível:</strong> {tec.nivel}</p>
                      {tec.especialidade && <p><strong>Especialidade:</strong> {tec.especialidade}</p>}
                      {tec.telefone && <p><strong>Telefone:</strong> {tec.telefone}</p>}
                      {tec.email && <p><strong>Email:</strong> {tec.email}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {indisponiveis.length > 0 && (
            <div className="tech-group">
              <h3 className="tech-group-title unavailable">Indisponíveis</h3>
              <div className="tech-grid">
                {indisponiveis.map(tec => (
                  <div key={tec.id} className="tech-card unavailable card-animated">
                    <div className="tech-header">
                      <div className="tech-status">
                        <XCircle size={20} strokeWidth={2} />
                        <span>Indisponível</span>
                      </div>
                      <div className="card-actions">
                        <button className="btn-icon-small" onClick={() => {
                          setTecnicos(tecnicos.map(t => 
                            t.id === tec.id ? {...t, disponivel: true} : t
                          ));
                        }}>
                          <CheckCircle size={16} strokeWidth={2} />
                        </button>
                        <button className="btn-icon-small" onClick={() => {
                          setItemEditando(tec);
                          setModalAberto('tecnico');
                        }}>
                          <Edit2 size={16} strokeWidth={2} />
                        </button>
                        <button className="btn-icon-small danger" onClick={() => {
                          if (window.confirm('Excluir?')) {
                            setTecnicos(tecnicos.filter(t => t.id !== tec.id));
                          }
                        }}>
                          <Trash2 size={16} strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                    <h3 className="tech-name">{tec.nome}</h3>
                    <div className="tech-info">
                      <p><strong>Nível:</strong> {tec.nivel}</p>
                      {tec.especialidade && <p><strong>Especialidade:</strong> {tec.especialidade}</p>}
                      {tec.telefone && <p><strong>Telefone:</strong> {tec.telefone}</p>}
                      {tec.email && <p><strong>Email:</strong> {tec.email}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="page">
        <div className="page-header-main">
          <div>
            <h1 className="page-title-animated">Equipe Técnica</h1>
            <p className="page-subtitle">Gerenciamento de técnicos</p>
          </div>
        </div>

        <div className="page-actions">
          <button className="btn-primary" onClick={() => setModalAberto('tecnico')}>
            <Plus size={18} strokeWidth={2} />
            <span>Adicionar Técnico</span>
          </button>
          <div className="search-box">
            <Search size={18} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar técnico..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        <div className="stats-grid-small">
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small blue">
              <Users size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Auxiliares</h4>
              <div className="stat-value-small">{auxiliares.length}</div>
            </div>
          </div>
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small purple">
              <Users size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Nível 1</h4>
              <div className="stat-value-small">{n1.length}</div>
            </div>
          </div>
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small green">
              <Users size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Nível 2</h4>
              <div className="stat-value-small">{n2.length}</div>
            </div>
          </div>
          <div className="stat-card-small card-animated">
            <div className="stat-icon-wrapper-small orange">
              <CheckCircle size={20} strokeWidth={2} />
            </div>
            <div className="stat-content-small">
              <h4>Disponíveis</h4>
              <div className="stat-value-small">{tecnicos.filter(t => t.disponivel).length}</div>
            </div>
          </div>
        </div>

        {tecnicos.length === 0 ? (
          <div className="empty-state">
            <Users size={48} strokeWidth={1.5} />
            <p>Nenhum técnico cadastrado</p>
          </div>
        ) : (
          <>
            {renderTecnicos(auxiliares, 'Auxiliares')}
            {renderTecnicos(n1, 'Nível 1 (N1)')}
            {renderTecnicos(n2, 'Nível 2 (N2)')}
          </>
        )}
      </div>
    );
  };

  const ModalEquipamento = () => {
    const [form, setForm] = useState(equipamentoEditando || {
      tipo: '',
      categoria: '',
      quantidade: 1
    });

    useEffect(() => {
      if (equipamentoEditando) {
        setForm(equipamentoEditando);
      }
    }, [equipamentoEditando]);

    const salvar = (e) => {
      e.preventDefault();
      if (equipamentoEditando) {
        setEquipamentos(equipamentos.map(eq => 
          eq.id === equipamentoEditando.id ? {...form, id: equipamentoEditando.id} : eq
        ));
      } else {
        setEquipamentos([...equipamentos, {...form, id: Date.now().toString()}]);
      }
      setModalAberto(null);
      setEquipamentoEditando(null);
      setForm({tipo: '', categoria: '', quantidade: 1});
    };

    return (
      <div className="modal-overlay" onClick={() => {
        setModalAberto(null);
        setEquipamentoEditando(null);
      }}>
        <div className="modal modal-animated" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{equipamentoEditando ? 'Editar' : 'Adicionar'} Equipamento</h2>
            <button className="btn-close" onClick={() => {
              setModalAberto(null);
              setEquipamentoEditando(null);
            }}>
              <X size={20} strokeWidth={2} />
            </button>
          </div>
          <form onSubmit={salvar}>
            <div className="form-group">
              <label>Tipo de Equipamento</label>
              <select value={form.tipo} onChange={(e) => setForm({...form, tipo: e.target.value})} required>
                <option value="">Selecione...</option>
                <option value="Mouse">Mouse</option>
                <option value="Teclado">Teclado</option>
                <option value="Monitor">Monitor</option>
                <option value="HD">HD</option>
                <option value="SSD">SSD</option>
                <option value="Memória RAM">Memória RAM</option>
                <option value="Fonte">Fonte</option>
                <option value="Processador">Processador</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
            <div className="form-group">
              <label>Categoria/Modelo</label>
              <input type="text" value={form.categoria} onChange={(e) => setForm({...form, categoria: e.target.value})} placeholder="Ex: DDR4 8GB" required />
            </div>
            <div className="form-group">
              <label>Quantidade</label>
              <input type="number" value={form.quantidade} onChange={(e) => setForm({...form, quantidade: parseInt(e.target.value)})} min="1" required />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => {
                setModalAberto(null);
                setEquipamentoEditando(null);
              }}>Cancelar</button>
              <button type="submit" className="btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const ModalMovimentacao = () => {
    const [form, setForm] = useState({
      tipo: '', equipamentoId: '', quantidade: 1, setor: '', responsavel: '', observacoes: ''
    });

    const salvar = (e) => {
      e.preventDefault();
      const equipamento = equipamentos.find(eq => eq.id === form.equipamentoId);
      if (!equipamento) { alert('⚠️ Selecione um equipamento!'); return; }
      if (form.tipo === 'saida' && equipamento.quantidade < form.quantidade) {
        alert('⚠️ Quantidade insuficiente!'); return;
      }
      const movimentacao = {
        id: Date.now().toString(), data: new Date().toISOString(), tipo: form.tipo, equipamentoId: form.equipamentoId,
        equipamentoNome: `${equipamento.tipo} - ${equipamento.categoria}`, quantidade: form.quantidade,
        setor: form.setor, responsavel: form.responsavel, observacoes: form.observacoes
      };
      setMovimentacoes([...movimentacoes, movimentacao]);
      setEquipamentos(equipamentos.map(eq => {
        if (eq.id === form.equipamentoId) {
          return {...eq, quantidade: form.tipo === 'entrada' ? eq.quantidade + form.quantidade : eq.quantidade - form.quantidade};
        }
        return eq;
      }));
      setModalAberto(null);
      setForm({tipo: '', equipamentoId: '', quantidade: 1, setor: '', responsavel: '', observacoes: ''});
      alert('✅ Movimentação registrada!');
    };

    return (
      <div className="modal-overlay" onClick={() => setModalAberto(null)}>
        <div className="modal modal-animated" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Nova Movimentação</h2>
            <button className="btn-close" onClick={() => setModalAberto(null)}><X size={20} strokeWidth={2} /></button>
          </div>
          <form onSubmit={salvar}>
            <div className="form-group">
              <label>Tipo</label>
              <select value={form.tipo} onChange={(e) => setForm({...form, tipo: e.target.value})} required>
                <option value="">Selecione...</option>
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </select>
            </div>
            <div className="form-group">
              <label>Equipamento</label>
              <select value={form.equipamentoId} onChange={(e) => setForm({...form, equipamentoId: e.target.value})} required>
                <option value="">Selecione...</option>
                {equipamentos.map(eq => (
                  <option key={eq.id} value={eq.id}>{eq.tipo} - {eq.categoria} (Estoque: {eq.quantidade})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Quantidade</label>
              <input type="number" value={form.quantidade} onChange={(e) => setForm({...form, quantidade: parseInt(e.target.value)})} min="1" required />
            </div>
            <div className="form-group">
              <label>Setor</label>
              <input type="text" value={form.setor} onChange={(e) => setForm({...form, setor: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Responsável</label>
              <input type="text" value={form.responsavel} onChange={(e) => setForm({...form, responsavel: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Observações</label>
              <textarea value={form.observacoes} onChange={(e) => setForm({...form, observacoes: e.target.value})} rows={3} />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setModalAberto(null)}>Cancelar</button>
              <button type="submit" className="btn-primary">Registrar</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const ModalTutorial = () => {
    const [form, setForm] = useState(itemEditando || {titulo: '', descricao: '', videoUrl: '', passos: ['']});
    useEffect(() => { if (itemEditando) setForm(itemEditando); }, [itemEditando]);

    const adicionarPasso = () => { setForm({...form, passos: [...form.passos, '']}); };
    const removerPasso = (idx) => { setForm({...form, passos: form.passos.filter((_, i) => i !== idx)}); };
    const atualizarPasso = (idx, valor) => {
      const novosPassos = [...form.passos];
      novosPassos[idx] = valor;
      setForm({...form, passos: novosPassos});
    };

    const salvar = (e) => {
      e.preventDefault();
      if (itemEditando) {
        setTutoriais(tutoriais.map(t => t.id === itemEditando.id ? {...form, id: itemEditando.id} : t));
      } else {
        setTutoriais([...tutoriais, {...form, id: Date.now().toString()}]);
      }
      setModalAberto(null);
      setItemEditando(null);
    };

    return (
      <div className="modal-overlay" onClick={() => { setModalAberto(null); setItemEditando(null); }}>
        <div className="modal modal-animated" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{itemEditando ? 'Editar' : 'Adicionar'} Tutorial</h2>
            <button className="btn-close" onClick={() => { setModalAberto(null); setItemEditando(null); }}><X size={20} strokeWidth={2} /></button>
          </div>
          <form onSubmit={salvar}>
            <div className="form-group">
              <label>Título</label>
              <input type="text" value={form.titulo} onChange={(e) => setForm({...form, titulo: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Descrição</label>
              <textarea value={form.descricao} onChange={(e) => setForm({...form, descricao: e.target.value})} rows={3} required />
            </div>
            <div className="form-group">
              <label>URL do Vídeo</label>
              <input type="url" value={form.videoUrl} onChange={(e) => setForm({...form, videoUrl: e.target.value})} placeholder="https://..." />
            </div>
            <div className="form-group">
              <label>Passos</label>
              {form.passos.map((passo, idx) => (
                <div key={idx} className="step-input">
                  <input type="text" value={passo} onChange={(e) => atualizarPasso(idx, e.target.value)} placeholder={`Passo ${idx + 1}`} />
                  {form.passos.length > 1 && (
                    <button type="button" className="btn-icon-small danger" onClick={() => removerPasso(idx)}><Trash2 size={16} strokeWidth={2} /></button>
                  )}
                </div>
              ))}
              <button type="button" className="btn-secondary btn-add-step" onClick={adicionarPasso}>
                <Plus size={16} strokeWidth={2} />
                <span>Adicionar Passo</span>
              </button>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => { setModalAberto(null); setItemEditando(null); }}>Cancelar</button>
              <button type="submit" className="btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const ModalLink = () => {
    const [form, setForm] = useState(itemEditando || { titulo: '', url: '', descricao: '', categoria: '' });
    useEffect(() => { if (itemEditando) setForm(itemEditando); }, [itemEditando]);

    const salvar = (e) => {
      e.preventDefault();
      if (itemEditando) {
        setLinks(links.map(l => l.id === itemEditando.id ? {...form, id: itemEditando.id} : l));
      } else {
        setLinks([...links, {...form, id: Date.now().toString()}]);
      }
      setModalAberto(null);
      setItemEditando(null);
    };

    return (
      <div className="modal-overlay" onClick={() => { setModalAberto(null); setItemEditando(null); }}>
        <div className="modal modal-animated" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{itemEditando ? 'Editar' : 'Adicionar'} Link</h2>
            <button className="btn-close" onClick={() => { setModalAberto(null); setItemEditando(null); }}><X size={20} strokeWidth={2} /></button>
          </div>
          <form onSubmit={salvar}>
            <div className="form-group">
              <label>Título</label>
              <input type="text" value={form.titulo} onChange={(e) => setForm({...form, titulo: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>URL</label>
              <input type="url" value={form.url} onChange={(e) => setForm({...form, url: e.target.value})} placeholder="https://..." required />
            </div>
            <div className="form-group">
              <label>Descrição</label>
              <textarea value={form.descricao} onChange={(e) => setForm({...form, descricao: e.target.value})} rows={2} />
            </div>
            <div className="form-group">
              <label>Categoria</label>
              <input type="text" value={form.categoria} onChange={(e) => setForm({...form, categoria: e.target.value})} placeholder="Ex: Sistemas" required />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => { setModalAberto(null); setItemEditando(null); }}>Cancelar</button>
              <button type="submit" className="btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const ModalTecnico = () => {
    const [form, setForm] = useState(itemEditando || { nome: '', nivel: 'Auxiliar', especialidade: '', telefone: '', email: '', disponivel: true });
    useEffect(() => { if (itemEditando) setForm(itemEditando); }, [itemEditando]);

    const salvar = (e) => {
      e.preventDefault();
      if (itemEditando) {
        setTecnicos(tecnicos.map(t => t.id === itemEditando.id ? {...form, id: itemEditando.id} : t));
      } else {
        setTecnicos([...tecnicos, {...form, id: Date.now().toString()}]);
      }
      setModalAberto(null);
      setItemEditando(null);
    };

    return (
      <div className="modal-overlay" onClick={() => { setModalAberto(null); setItemEditando(null); }}>
        <div className="modal modal-animated" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{itemEditando ? 'Editar' : 'Adicionar'} Técnico</h2>
            <button className="btn-close" onClick={() => { setModalAberto(null); setItemEditando(null); }}><X size={20} strokeWidth={2} /></button>
          </div>
          <form onSubmit={salvar}>
            <div className="form-group">
              <label>Nome</label>
              <input type="text" value={form.nome} onChange={(e) => setForm({...form, nome: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Nível</label>
              <select value={form.nivel} onChange={(e) => setForm({...form, nivel: e.target.value})} required>
                <option value="Auxiliar">Auxiliar</option>
                <option value="N1">N1</option>
                <option value="N2">N2</option>
              </select>
            </div>
            <div className="form-group">
              <label>Especialidade</label>
              <input type="text" value={form.especialidade} onChange={(e) => setForm({...form, especialidade: e.target.value})} placeholder="Ex: Hardware" />
            </div>
            <div className="form-group">
              <label>Telefone</label>
              <input type="tel" value={form.telefone} onChange={(e) => setForm({...form, telefone: e.target.value})} placeholder="(00) 00000-0000" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" checked={form.disponivel} onChange={(e) => setForm({...form, disponivel: e.target.checked})} />
                <span>Disponível para chamados</span>
              </label>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => { setModalAberto(null); setItemEditando(null); }}>Cancelar</button>
              <button type="submit" className="btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        {paginaAtual === 'dashboard' && <Dashboard />}
        {paginaAtual === 'estoque' && <Estoque />}
        {paginaAtual === 'movimentacoes' && <Movimentacoes />}
        {paginaAtual === 'relatorios' && <Relatorios />}
        {paginaAtual === 'tutoriais' && <Tutoriais />}
        {paginaAtual === 'links' && <LinksUteis />}
        {paginaAtual === 'tecnicos' && <Tecnicos />}
      </div>
      
      {modalAberto === 'equipamento' && <ModalEquipamento />}
      {modalAberto === 'movimentacao' && <ModalMovimentacao />}
      {modalAberto === 'tutorial' && <ModalTutorial />}
      {modalAberto === 'link' && <ModalLink />}
      {modalAberto === 'tecnico' && <ModalTecnico />}
    </div>
  );
}