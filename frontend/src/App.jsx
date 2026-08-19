import React, { useState, useEffect, useRef } from 'react';
import {
  Bot, User, Send, Plus, Sparkles, Code, BarChart3, Search,
  Palette, Terminal, Cpu, Sun, Moon, Trash2, Copy, Check,
  ChevronDown, ChevronUp, Sliders, ShieldCheck, Zap, Globe,
  Database, Brain, FileText, Menu, X, Settings, Key,
  Eye, EyeOff, Volume2, VolumeX, Download, LogIn, LogOut, Edit3, Mail, Calendar, Shield, Users, ShieldAlert, Activity, Lock
} from 'lucide-react';

const getApiBase = () => {
  const custom = localStorage.getItem('CUSTOM_API_BASE');
  if (custom) return custom;
  if (import.meta.env.VITE_API_BASE_URL) return import.meta.env.VITE_API_BASE_URL;
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return 'https://nexus-ai-backend-e0jn.onrender.com';
  }
  return 'http://127.0.0.1:8000';
};

const PERSONAS = [
  {
    id: 'general', name: 'Nexus Core', role: 'Autonomous Assistant',
    icon: Bot, color: '#C9933A',
    starters: [
      { title: 'Explain AI Agents', text: 'Explain how autonomous AI Agents work in Tamil and English with simple examples.' },
      { title: 'Plan an App', text: 'Create a step-by-step roadmap to build an AI SaaS application with React and FastAPI.' }
    ]
  },
  {
    id: 'coder', name: 'Code Engineer', role: 'Full-Stack Developer',
    icon: Code, color: '#818cf8',
    starters: [
      { title: 'FastAPI REST API', text: 'Write a full FastAPI microservice with authentication, Pydantic schemas, and CRUD routes.' },
      { title: 'Optimized Algorithm', text: 'Write a Python program to solve the Two Sum problem in O(n) time with line-by-line explanation.' }
    ]
  },
  {
    id: 'analyst', name: 'Data Analyst', role: 'Metrics & Intelligence',
    icon: BarChart3, color: '#34d399',
    starters: [
      { title: 'DB Optimization', text: 'How do I optimize Postgres and pgvector indexing for sub-50ms vector similarity searches?' },
      { title: 'Performance Metrics', text: 'Generate an analytical comparison table comparing Redis cache vs Direct database queries.' }
    ]
  },
  {
    id: 'researcher', name: 'Deep Researcher', role: 'Synthesizer & Investigator',
    icon: Search, color: '#fbbf24',
    starters: [
      { title: 'Agent Memory', text: 'Compare short-term working context vs persistent vector embeddings in autonomous AI Agents.' },
      { title: 'RAG Best Practices', text: 'What are the modern best practices for semantic chunking and hybrid reranking in RAG?' }
    ]
  },
  {
    id: 'creative', name: 'Creative UX', role: 'Product & UX Designer',
    icon: Palette, color: '#f472b6',
    starters: [
      { title: 'AI Startup Ideas', text: 'Brainstorm 3 innovative AI Agent product concepts for software developers.' },
      { title: 'Landing Page Copy', text: 'Write a high-converting hero headline and value proposition for an AI developer platform.' }
    ]
  }
];

const TOOL_ICONS = { Globe, Code, Database, Brain, FileText, Cpu };

const INITIAL_DEMO_USERS = [
  {
    id: 'admin_root',
    name: 'System Admin',
    email: 'admin@nexus.ai',
    role: 'admin',
    jobTitle: 'Super Administrator',
    bio: 'System Administrator with full access to user chat logs, system status & analytics.',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AdminRoot',
    joinedDate: 'Aug 2026',
    lastActive: 'Just now'
  },
  {
    id: 'user_varatha',
    name: 'Varatha',
    email: 'varatha@nexus.ai',
    role: 'user',
    jobTitle: 'Frontend Engineer',
    bio: 'Building AI Agent applications with React & Render.',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Varatha',
    joinedDate: 'Aug 2026',
    lastActive: '5 mins ago'
  },
  {
    id: 'user_divya',
    name: 'Divya',
    email: 'divya@nexus.ai',
    role: 'user',
    jobTitle: 'Full-Stack Developer',
    bio: 'Exploring Gemini 3.7 Flash autonomous reasoning.',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Divya',
    joinedDate: 'Aug 2026',
    lastActive: '12 mins ago'
  }
];

const INITIAL_USER_CHATS = {
  'user_varatha': [
    {
      id: 'chat_v1',
      title: 'Python Array Methods',
      createdAt: Date.now() - 3600000,
      messages: [
        { role: 'user', content: 'python la array list epdi add pandrathu', timestamp: '11:20 AM' },
        { role: 'agent', content: 'Python-la list-la items add panna 3 main methods use pannalam:\n1. `append(item)` - Kadaisiyula add panna\n2. `insert(index, item)` - Specific position-la add panna\n3. `extend([items])` - Multiple elements-a add panna.', timestamp: '11:20 AM' }
      ]
    },
    {
      id: 'chat_v2',
      title: 'Render Build Troubleshooting',
      createdAt: Date.now() - 7200000,
      messages: [
        { role: 'user', content: 'render build time limit and deploy process', timestamp: '10:15 AM' },
        { role: 'agent', content: 'Render Static Sites use `npm run build` command and publish `frontend/dist`. Build time is typically under 2 minutes.', timestamp: '10:15 AM' }
      ]
    }
  ],
  'user_divya': [
    {
      id: 'chat_d1',
      title: 'FastAPI Backend Integration',
      createdAt: Date.now() - 14400000,
      messages: [
        { role: 'user', content: 'what is Gemini 3.7 Flash model speed', timestamp: '09:00 AM' },
        { role: 'agent', content: 'Google Gemini 3.7 Flash provides sub-second (under 800ms) AI reasoning across complex coding and multimodal tasks.', timestamp: '09:00 AM' }
      ]
    }
  ]
};

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('nexus_theme') || 'dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePersonaId, setActivePersonaId] = useState('general');
  const [deepReasoning, setDeepReasoning] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverOnline, setServerOnline] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toolsModalOpen, setToolsModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [availableTools, setAvailableTools] = useState([]);
  const [testingToolId, setTestingToolId] = useState(null);
  const [toolResults, setToolResults] = useState({});
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [expandedThoughts, setExpandedThoughts] = useState({});
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('nexus_api_key') || '');
  const [tempApiKey, setTempApiKey] = useState('');
  const [tempBackendUrl, setTempBackendUrl] = useState(() => localStorage.getItem('CUSTOM_API_BASE') || '');
  const [showKey, setShowKey] = useState(false);
  const [keySaved, setKeySaved] = useState(false);
  const [lastLatency, setLastLatency] = useState(null);
  
  // User Authentication & Profile State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('nexus_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editProfileMode, setEditProfileMode] = useState(false);
  const [authTab, setAuthTab] = useState('login');

  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');

  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editAvatar, setEditAvatar] = useState('');

  // Admin Console & User Store State
  const [allUsers, setAllUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('nexus_all_users');
      return saved ? JSON.parse(saved) : INITIAL_DEMO_USERS;
    } catch { return INITIAL_DEMO_USERS; }
  });
  const [allUserChats, setAllUserChats] = useState(() => {
    try {
      const saved = localStorage.getItem('nexus_all_user_chats');
      return saved ? JSON.parse(saved) : INITIAL_USER_CHATS;
    } catch { return INITIAL_USER_CHATS; }
  });
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminTab, setAdminTab] = useState('chats'); // 'chats' | 'users' | 'analytics'
  const [selectedAdminUserId, setSelectedAdminUserId] = useState('user_varatha');
  const [selectedAdminChatId, setSelectedAdminChatId] = useState(null);

  const [sessions, setSessions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nexus_sessions') || '[]'); } catch { return []; }
  });
  const [currentSessionId, setCurrentSessionId] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('nexus_sessions') || '[]');
    return saved.length ? saved[0].id : 'default';
  });

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Ensure at least one session
  useEffect(() => {
    if (sessions.length === 0) {
      const s = { id: 'default', title: 'New Conversation', messages: [], createdAt: Date.now() };
      setSessions([s]);
      setCurrentSessionId('default');
    }
  }, []);

  const currentSession = sessions.find(s => s.id === currentSessionId) || sessions[0] || { id: 'default', title: 'New Conversation', messages: [] };
  const activePersona = PERSONAS.find(p => p.id === activePersonaId) || PERSONAS[0];
  const ActiveIcon = activePersona.icon;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nexus_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('nexus_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [currentSession?.messages, loading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [inputMessage]);

  const [apiBase, setApiBase] = useState(getApiBase);

  const checkHealth = async (targetUrl = apiBase) => {
    try {
      const r = await fetch(`${targetUrl}/health`);
      setServerOnline(r.ok);
    } catch { setServerOnline(false); }
  };

  const fetchTools = async (targetUrl = apiBase) => {
    try {
      const r = await fetch(`${targetUrl}/api/v1/tools`);
      if (r.ok) { const d = await r.json(); setAvailableTools(d.tools || []); }
    } catch {
      setAvailableTools([
        { id: 'web_search',       name: 'Live Web Search',     description: 'Real-time global search.',            icon: 'Globe'    },
        { id: 'code_interpreter', name: 'Python Sandbox',      description: 'Secure Python code execution.',       icon: 'Code'     },
        { id: 'sql_query',        name: 'SQL Explorer',         description: 'Relational database queries.',        icon: 'Database' },
        { id: 'memory_store',     name: 'Vector Memory',       description: 'Long-term semantic embeddings.',      icon: 'Brain'    },
        { id: 'file_reader',      name: 'Document Parser',     description: 'PDF & file text extraction.',         icon: 'FileText' },
      ]);
    }
  };

  useEffect(() => {
    checkHealth(apiBase);
    fetchTools(apiBase);
    const t = setInterval(() => checkHealth(apiBase), 8000);
    return () => clearInterval(t);
  }, [apiBase]);

  const createNewChat = () => {
    const s = { id: Date.now().toString(), title: 'New Conversation', messages: [], createdAt: Date.now() };
    setSessions(prev => [s, ...prev]);
    setCurrentSessionId(s.id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const deleteSession = (e, id) => {
    e.stopPropagation();
    const filtered = sessions.filter(s => s.id !== id);
    if (filtered.length === 0) {
      const s = { id: Date.now().toString(), title: 'New Conversation', messages: [], createdAt: Date.now() };
      setSessions([s]);
      setCurrentSessionId(s.id);
    } else {
      setSessions(filtered);
      if (currentSessionId === id) setCurrentSessionId(filtered[0].id);
    }
  };

  const handleAdminLogin = () => {
    const adminUser = INITIAL_DEMO_USERS[0];
    setCurrentUser(adminUser);
    localStorage.setItem('nexus_user', JSON.stringify(adminUser));
    setAuthModalOpen(false);
    setAuthError('');
    setAdminModalOpen(true);
  };

  const handleDemoUserLogin = (userKey) => {
    const targetUser = INITIAL_DEMO_USERS.find(u => u.id === userKey) || INITIAL_DEMO_USERS[1];
    setCurrentUser(targetUser);
    localStorage.setItem('nexus_user', JSON.stringify(targetUser));
    
    // Load that user's chat sessions into active state if available
    const userChats = allUserChats[targetUser.id] || [];
    if (userChats.length > 0) {
      setSessions(userChats);
      setCurrentSessionId(userChats[0].id);
    }
    setAuthModalOpen(false);
    setAuthError('');
  };

  const handleLoginSubmit = (e) => {
    if (e) e.preventDefault();
    if (!authEmail.trim()) { setAuthError('Please enter your email address'); return; }
    
    // Check if logging in as Admin
    if (authEmail.trim().toLowerCase() === 'admin@nexus.ai' || authPassword === 'admin') {
      handleAdminLogin();
      return;
    }

    const name = authName.trim() || authEmail.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    const userId = 'user_' + name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const userObj = {
      id: userId,
      name: capitalizedName,
      email: authEmail.trim(),
      role: 'user',
      jobTitle: 'AI Developer',
      bio: 'Building and exploring autonomous AI agents with Nexus.',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      lastActive: 'Just now'
    };

    // Save to all users registry
    setAllUsers(prev => {
      const exists = prev.some(u => u.email === userObj.email);
      const updated = exists ? prev.map(u => u.email === userObj.email ? { ...u, ...userObj } : u) : [userObj, ...prev];
      localStorage.setItem('nexus_all_users', JSON.stringify(updated));
      return updated;
    });

    setCurrentUser(userObj);
    localStorage.setItem('nexus_user', JSON.stringify(userObj));
    setAuthModalOpen(false);
    setAuthError('');
  };

  const handleGuestLogin = () => {
    handleDemoUserLogin('user_varatha');
  };

  // Sync active user chats to global Admin User Chats store
  useEffect(() => {
    if (currentUser && currentUser.id && sessions.length > 0) {
      setAllUserChats(prev => {
        const updated = { ...prev, [currentUser.id]: sessions };
        localStorage.setItem('nexus_all_user_chats', JSON.stringify(updated));
        return updated;
      });
    }
  }, [sessions, currentUser]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('nexus_user');
    setProfileModalOpen(false);
  };

  const handleSaveProfile = (e) => {
    if (e) e.preventDefault();
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      name: editName.trim() || currentUser.name,
      bio: editBio.trim(),
      role: editRole.trim() || currentUser.role,
      avatar: editAvatar.trim() || currentUser.avatar
    };
    setCurrentUser(updated);
    localStorage.setItem('nexus_user', JSON.stringify(updated));
    setEditProfileMode(false);
  };

  const openProfileModal = () => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }
    setEditName(currentUser.name || '');
    setEditBio(currentUser.bio || '');
    setEditRole(currentUser.role || '');
    setEditAvatar(currentUser.avatar || '');
    setEditProfileMode(false);
    setProfileModalOpen(true);
  };

  const handleSaveApiKey = async () => {
    const key = tempApiKey.trim();
    const rawUrl = tempBackendUrl.trim().replace(/\/$/, '');
    if (key) {
      setApiKey(key);
      localStorage.setItem('nexus_api_key', key);
    }
    const targetUrl = rawUrl || apiBase;
    if (targetUrl) {
      localStorage.setItem('CUSTOM_API_BASE', targetUrl);
      setApiBase(targetUrl);
      checkHealth(targetUrl);
      fetchTools(targetUrl);
    }
    if (key) {
      try {
        await fetch(`${targetUrl}/api/v1/save-keys`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(key.startsWith('sk-') ? { openai_key: key } : { gemini_key: key })
        });
      } catch {}
    }
    setKeySaved(true);
    setTimeout(() => { 
      setKeySaved(false); 
      setSettingsModalOpen(false); 
    }, 1200);
  };

  const handleSendMessage = async (text = null) => {
    const message = (text || inputMessage).trim();
    if (!message || loading) return;
    setInputMessage('');
    if (textareaRef.current) textareaRef.current.style.height = '24px';

    const userMsg = { role: 'user', content: message, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    const history = currentSession ? [...currentSession.messages, userMsg] : [userMsg];

    setSessions(prev => prev.map(s => {
      if (s.id !== currentSessionId) return s;
      const isDefault = !s.title || s.title === 'New Conversation' || s.title.startsWith('Conversation ');
      const newTitle = isDefault ? (message.length > 32 ? message.slice(0, 32) + '…' : message) : s.title;
      return { ...s, title: newTitle, messages: history };
    }));
    setLoading(true);
    const t0 = Date.now();

    try {
      const res = await fetch(`${apiBase}/api/v1/chat`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, persona: activePersonaId, model: 'gemini-2.0-flash', deep_reasoning: deepReasoning, api_key: apiKey || null, history: history.slice(-6).map(m => ({ role: m.role, content: m.content })) })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const ms = Date.now() - t0;
      setLastLatency(ms);
      const agentMsg = {
        role: 'agent', content: data.message,
        thought_process: data.thought_process || [],
        tools_used: data.tools_used || [],
        latency_ms: data.latency_ms || ms,
        timestamp: data.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, persona: activePersonaId, messages: [...history, agentMsg] } : s));
      setServerOnline(true);
    } catch (err) {
      const isDeployed = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
      const helpMsg = isDeployed 
        ? `To fix this on Render:\n1. Open your **Render Static Site** settings.\n2. Add Environment Variable: \`VITE_API_BASE_URL\` = \`https://nexus-ai-backend-e0jn.onrender.com\`.\n3. Click **Clear Cache & Deploy**.` 
        : `Make sure the FastAPI server is running:\n\`\`\`bash\npython -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000\n\`\`\``;

      const errMsg = { 
        role: 'agent', 
        content: `**Connection Error**\n\nCould not reach backend API at \`${apiBase}\`.\n\n*${err.message}*\n\n${helpMsg}`, 
        thought_process: [], 
        tools_used: [], 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, persona: activePersonaId, messages: [...history, errMsg] } : s));
      setServerOnline(false);
    } finally { setLoading(false); }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }
  };

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const toggleThoughts = idx => setExpandedThoughts(p => ({ ...p, [idx]: !p[idx] }));

  const toggleSpeech = (text, idx) => {
    if (!window.speechSynthesis) return;
    if (speakingIndex === idx) { window.speechSynthesis.cancel(); setSpeakingIndex(null); return; }
    window.speechSynthesis.cancel();
    const clean = text.replace(/```[\s\S]*?```/g, 'code block.').replace(/[#*`_>]/g, '');
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 1.05;
    u.onend = u.onerror = () => setSpeakingIndex(null);
    setSpeakingIndex(idx);
    window.speechSynthesis.speak(u);
  };

  const exportChat = () => {
    if (!currentSession?.messages.length) return;
    let md = `# ${currentSession.title}\n\n`;
    currentSession.messages.forEach(m => { md += `**${m.role === 'user' ? 'You' : 'Nexus AI'}** (${m.timestamp})\n\n${m.content}\n\n---\n\n`; });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown' }));
    a.download = `nexus-${Date.now()}.md`;
    a.click();
  };

  const executeToolTest = async toolId => {
    setTestingToolId(toolId);
    try {
      const r = await fetch(`${API_BASE}/api/v1/execute-tool`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tool_id: toolId, input_data: { query: 'AI Agents 2025', code: 'import sys; print(sys.version)' } }) });
      const d = await r.json();
      setToolResults(p => ({ ...p, [toolId]: d }));
    } catch { setToolResults(p => ({ ...p, [toolId]: { error: 'Tool failed' } })); }
    finally { setTestingToolId(null); }
  };

  // ── Markdown renderer ────────────────────────────────────────────────────
  const renderContent = content => {
    return content.split(/(```[\s\S]*?```)/g).map((part, i) => {
      if (part.startsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        const lang = lines[0] && lines[0].length < 20 && !lines[0].includes(' ') ? lines[0] : '';
        const code = lang ? lines.slice(1).join('\n') : lines.join('\n');
        const ckey = `code_${i}`;
        return (
          <div key={i} className="code-block">
            <div className="code-block-header">
              <span className="code-lang">{lang || 'code'}</span>
              <button className="code-copy-btn" onClick={() => copyText(code, ckey)}>
                {copiedIndex === ckey ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
              </button>
            </div>
            <pre><code>{code}</code></pre>
          </div>
        );
      }
      return (
        <div key={i} style={{ whiteSpace: 'pre-wrap' }}>
          {part.split('\n').map((line, j) => {
            if (line.startsWith('### ')) return <h3 key={j} style={{ fontSize: '1rem', fontWeight: 700, margin: '14px 0 6px', color: 'var(--accent-bright)', letterSpacing: '-0.02em' }}>{line.slice(4)}</h3>;
            if (line.startsWith('## '))  return <h2 key={j} style={{ fontSize: '1.05rem', fontWeight: 700, margin: '16px 0 6px', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{line.slice(3)}</h2>;
            if (line.startsWith('> '))   return <blockquote key={j} style={{ borderLeft: '3px solid var(--accent-primary)', paddingLeft: '12px', margin: '8px 0', color: 'var(--text-secondary)', fontStyle: 'italic', background: 'var(--accent-dim)', padding: '8px 12px', borderRadius: '0 6px 6px 0' }}>{line.slice(2)}</blockquote>;
            if (line.startsWith('- ') || line.startsWith('* ')) return <div key={j} style={{ display: 'flex', gap: '8px', margin: '3px 0' }}><span style={{ color: 'var(--accent-primary)', marginTop: '1px', flexShrink: 0 }}>▸</span><span>{line.slice(2)}</span></div>;
            if (/^\d+\.\s/.test(line)) {
              const num = line.match(/^(\d+)\./)[1];
              return <div key={j} style={{ display: 'flex', gap: '8px', margin: '3px 0' }}><span style={{ color: 'var(--accent-primary)', fontWeight: 700, minWidth: '18px', flexShrink: 0 }}>{num}.</span><span>{line.replace(/^\d+\.\s/, '')}</span></div>;
            }
            // Bold **text**
            const withBold = line.split(/(\*\*[^*]+\*\*)/g).map((seg, si) =>
              seg.startsWith('**') ? <strong key={si} style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{seg.slice(2, -2)}</strong> : seg
            );
            return <span key={j}>{withBold}{j < part.split('\n').length - 1 ? '\n' : ''}</span>;
          })}
        </div>
      );
    });
  };

  const filteredSessions = sessions.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

  // ── JSX ────────────────────────────────────────────────────────────────
  return (
    <div className="app-container">

      {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
      <aside className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>

        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-logo"><Bot size={18} /></div>
            <div>
              <div className="brand-name">Nexus AI</div>
              <div className="brand-tagline">Pro Agent</div>
            </div>
          </div>
          <button className="icon-btn" onClick={() => setSidebarOpen(false)}><X size={15} /></button>
        </div>

        <button className="new-chat-btn" onClick={createNewChat}>
          <Plus size={15} /> New Conversation
        </button>

        {/* Personas */}
        <div className="persona-section">
          <div className="section-label">Agent Persona</div>
          <div className="persona-list">
            {PERSONAS.map(p => {
              const PIcon = p.icon;
              const active = p.id === activePersonaId;
              return (
                <button key={p.id} className={`persona-item ${active ? 'active' : ''}`} onClick={() => setActivePersonaId(p.id)}>
                  <div className="persona-icon" style={{ background: active ? `${p.color}22` : 'var(--bg-elevated)' }}>
                    <PIcon size={14} style={{ color: active ? p.color : 'var(--text-muted)' }} />
                  </div>
                  <div className="persona-info">
                    <div className="persona-name">{p.name}</div>
                    <div className="persona-role">{p.role}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="divider" />

        {/* History */}
        <div className="history-section">
          <div className="section-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>History</span>
            <span style={{ color: 'var(--text-muted)' }}>{sessions.length}</span>
          </div>
          {sessions.length > 3 && (
            <input className="search-input" style={{ marginBottom: '8px' }} type="text" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          )}
          {filteredSessions.map(s => {
            const msgCount = s.messages ? s.messages.length : 0;
            return (
              <div 
                key={s.id} 
                className={`history-item ${s.id === currentSessionId ? 'active' : ''}`} 
                onClick={() => {
                  setCurrentSessionId(s.id);
                  if (s.persona) setActivePersonaId(s.persona);
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
              >
                <FileText size={13} style={{ flexShrink: 0, color: s.id === currentSessionId ? 'var(--accent-primary)' : 'var(--text-muted)' }} />
                <span className="history-item-title" title={s.title}>{s.title || 'New Conversation'}</span>
                {msgCount > 0 && (
                  <span style={{ fontSize: 10, color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: 4, flexShrink: 0 }}>
                    {msgCount}
                  </span>
                )}
                <button className="history-delete" onClick={e => deleteSession(e, s.id)} title="Delete Conversation"><Trash2 size={12} /></button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          {currentUser?.role === 'admin' && (
            <button className="sidebar-footer-btn" onClick={() => setAdminModalOpen(true)} style={{ color: '#f59e0b', background: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
              <ShieldAlert size={13} /> Admin Console
            </button>
          )}
          <button className="sidebar-footer-btn" onClick={openProfileModal}>
            <User size={13} /> {currentUser ? currentUser.name : 'Profile'}
          </button>
          <button className="sidebar-footer-btn" onClick={() => setToolsModalOpen(true)}>
            <Sliders size={13} /> Tools
          </button>
          <button className="sidebar-footer-btn" onClick={() => { setTempApiKey(apiKey); setSettingsModalOpen(true); }}>
            <Settings size={13} /> Settings
          </button>
        </div>
      </aside>

      {/* ── MAIN ────────────────────────────────────────────────────────── */}
      <div className="main-area">

        {/* Topbar */}
        <div className="topbar">
          {!sidebarOpen && (
            <button className="topbar-menu-btn" onClick={() => setSidebarOpen(true)}><Menu size={17} /></button>
          )}

          <div className="topbar-title" style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '320px' }}>
              {currentSession?.title || 'New Conversation'}
            </span>
            <span className="badge badge-gold" style={{ fontSize: 10.5, textTransform: 'uppercase', flexShrink: 0, padding: '2px 8px' }}>
              <ActiveIcon size={11} style={{ marginRight: 4, verticalAlign: 'middle', color: activePersona.color }} />
              {activePersona.name}
            </span>
          </div>

          <div className="topbar-actions">
            <div className="status-pill">
              <span className="status-dot" style={{ background: serverOnline ? 'var(--success)' : 'var(--danger)', boxShadow: serverOnline ? '0 0 6px var(--success)' : 'none' }} />
              {serverOnline ? 'Gemini Live' : 'Offline'}
            </div>

            {currentUser?.role === 'admin' && (
              <button className="topbar-btn" onClick={() => setAdminModalOpen(true)} title="Admin Console" style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '4px 10px', borderRadius: 'var(--r-full)', fontSize: 11, fontWeight: 700 }}>
                <ShieldAlert size={12} /> ADMIN
              </button>
            )}

            {lastLatency && (
              <div className="latency-badge" style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', background: 'var(--accent-teal-dim)', color: 'var(--accent-teal)', border: '1px solid rgba(45,212,191,0.2)', borderRadius: 'var(--r-full)', fontSize: 11, fontWeight: 700 }}>
                <Zap size={11} /> {lastLatency}ms
              </div>
            )}

            <button className="topbar-btn" onClick={openProfileModal} title="User Profile" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 'var(--r-full)', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              {currentUser ? (
                <>
                  <img src={currentUser.avatar} alt="User Avatar" style={{ width: 18, height: 18, borderRadius: '50%' }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{currentUser.name}</span>
                </>
              ) : (
                <>
                  <User size={13} />
                  <span style={{ fontSize: 12, fontWeight: 600 }}>Login</span>
                </>
              )}
            </button>

            <button className="topbar-btn" onClick={exportChat} title="Export Chat"><Download size={14} /></button>
            <button className="topbar-btn" onClick={() => { setTempApiKey(apiKey); setSettingsModalOpen(true); }}><Key size={14} /></button>
            <button className="topbar-btn" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        {/* Chat area */}
        <div className="chat-container">
          {!currentSession?.messages?.length ? (
            /* ── Welcome ── */
            <div className="welcome-screen">
              <div className="welcome-icon"><ActiveIcon size={26} style={{ color: '#0B1120' }} /></div>
              <h1 className="welcome-title">
                Meet <span>{activePersona.name}</span>
              </h1>
              <p className="welcome-subtitle">{activePersona.description} — Ask anything in Tamil or English.</p>

              <div className="starter-grid">
                {activePersona.starters.map((s, i) => (
                  <button key={i} className="starter-card" onClick={() => handleSendMessage(s.text)}>
                    <div className="starter-card-title">
                      <Sparkles size={13} style={{ display: 'inline', marginRight: 5, color: 'var(--accent-primary)', verticalAlign: 'middle' }} />
                      {s.title}
                    </div>
                    <div className="starter-card-text">{s.text}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* ── Messages ── */
            <div className="message-list">
              {currentSession.messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const hasThoughts = msg.thought_process?.length > 0;
                const expanded = expandedThoughts[idx] ?? false;

                return (
                  <div key={idx} className={`message ${isUser ? 'user' : ''}`}>
                    <div className={`msg-avatar ${isUser ? 'user-avatar' : 'agent-avatar'}`}>
                      {isUser ? <User size={14} style={{ color: 'var(--text-secondary)' }} /> : <Bot size={14} style={{ color: '#0B1120' }} />}
                    </div>

                    <div className="msg-body">
                      {/* Thought process */}
                      {!isUser && hasThoughts && (
                        <div className="reasoning-block">
                          <div className={`reasoning-header ${expanded ? 'open' : ''}`} onClick={() => toggleThoughts(idx)}>
                            <Brain size={12} style={{ color: 'var(--accent-primary)' }} />
                            <span className="reasoning-label">Agent Reasoning · {msg.thought_process.length} steps</span>
                            {expanded ? <ChevronUp size={12} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} />}
                          </div>
                          {expanded && (
                            <div className="reasoning-body">
                              {msg.thought_process.map((step, si) => (
                                <div key={si} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                                  <ShieldCheck size={13} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: 2 }} />
                                  <div>
                                    <div style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: 12, marginBottom: 2 }}>{step.title}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: 11.5 }}>{step.detail}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bubble */}
                      <div className={isUser ? 'user-bubble' : 'agent-bubble'}>
                        {renderContent(msg.content)}
                      </div>

                      {/* Meta */}
                      <div className="msg-meta">
                        <span className="msg-time">{msg.timestamp}</span>
                        {!isUser && msg.latency_ms && (
                          <span className="msg-model-badge"><Zap size={10} style={{ display: 'inline', marginRight: 2 }} />{msg.latency_ms}ms</span>
                        )}
                        {!isUser && (
                          <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
                            <button className="msg-action-btn" onClick={() => toggleSpeech(msg.content, idx)} title={speakingIndex === idx ? 'Stop' : 'Read aloud'}>
                              {speakingIndex === idx ? <VolumeX size={13} /> : <Volume2 size={13} />}
                            </button>
                            <button className="msg-action-btn" onClick={() => copyText(msg.content, `msg_${idx}`)} title="Copy">
                              {copiedIndex === `msg_${idx}` ? <Check size={13} style={{ color: 'var(--success)' }} /> : <Copy size={13} />}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing */}
              {loading && (
                <div className="message">
                  <div className="msg-avatar agent-avatar"><Bot size={14} style={{ color: '#0B1120' }} /></div>
                  <div className="msg-body">
                    <div className="agent-bubble" style={{ paddingTop: 12, paddingBottom: 12 }}>
                      <div className="typing-indicator">
                        <div className="typing-dot" />
                        <div className="typing-dot" />
                        <div className="typing-dot" />
                        <span style={{ marginLeft: 8, fontSize: 12.5, color: 'var(--text-muted)' }}>Nexus AI is thinking…</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* ── Input ─────────────────────────────────────────────────────── */}
        <div className="input-area">
          <div className="input-wrapper">
            <div className="input-box">
              <textarea
                ref={textareaRef}
                className="chat-textarea"
                placeholder={`Ask ${activePersona.name} anything… (Enter to send, Shift+Enter for new line)`}
                value={inputMessage}
                onChange={e => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
              />
              <button
                className="send-btn"
                disabled={!inputMessage.trim() || loading}
                onClick={() => handleSendMessage()}
              >
                <Send size={15} />
              </button>
            </div>
            <div className="input-hint">
              <span className="input-hint-text">
                Powered by Google Gemini · Tamil &amp; English supported
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  className="topbar-btn"
                  style={{ padding: '3px 8px', fontSize: 11 }}
                  onClick={() => setDeepReasoning(r => !r)}
                  title="Toggle deep reasoning"
                >
                  <Brain size={11} />
                  <span style={{ marginLeft: 4 }}>Reasoning {deepReasoning ? 'ON' : 'OFF'}</span>
                </button>
                {lastLatency && <span className="latency-badge"><Zap size={10} style={{ display: 'inline', marginRight: 3 }} />{lastLatency}ms</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SETTINGS MODAL ────────────────────────────────────────────── */}
      {settingsModalOpen && (
        <div className="modal-overlay" onClick={() => setSettingsModalOpen(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title"><Key size={17} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'var(--accent-primary)' }} />API Settings</span>
              <button className="modal-close" onClick={() => setSettingsModalOpen(false)}><X size={14} /></button>
            </div>

            <div className={`key-status ${serverOnline ? 'ok' : 'err'}`}>
              {serverOnline ? <><ShieldCheck size={14} /> Gemini 3.7 Flash · Live &amp; Connected</> : <><X size={14} /> Backend Offline — Start FastAPI server</>}
            </div>

            <div className="form-group">
              <label className="form-label">Backend Service URL (Render / Localhost)</label>
              <input
                type="text"
                className="form-input"
                placeholder="https://nexus-ai-backend.onrender.com"
                value={tempBackendUrl}
                onChange={e => setTempBackendUrl(e.target.value)}
              />
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                Current API Endpoint: <code style={{ color: 'var(--accent-primary)' }}>{apiBase}</code>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Update API Key (optional)</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showKey ? 'text' : 'password'}
                  className="form-input"
                  placeholder="AIza… (Gemini) or sk-… (OpenAI)"
                  value={tempApiKey}
                  onChange={e => setTempApiKey(e.target.value)}
                  style={{ paddingRight: 40 }}
                />
                <button onClick={() => setShowKey(s => !s)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {keySaved && (
              <div className="key-status ok" style={{ marginBottom: 12 }}>
                <Check size={14} /> Saved successfully!
              </div>
            )}

            <button className="btn-primary" onClick={handleSaveApiKey}>Save Key</button>
          </div>
        </div>
      )}

      {/* ── TOOLS MODAL ───────────────────────────────────────────────── */}
      {toolsModalOpen && (
        <div className="modal-overlay" onClick={() => setToolsModalOpen(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title"><Cpu size={17} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'var(--accent-primary)' }} />Agent Tools</span>
              <button className="modal-close" onClick={() => setToolsModalOpen(false)}><X size={14} /></button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
              Nexus AI integrates specialized tools to execute code, query databases, and search the web autonomously.
            </p>
            <div className="tool-grid">
              {availableTools.map(tool => {
                const TIcon = TOOL_ICONS[tool.icon] || Cpu;
                const testing = testingToolId === tool.id;
                const result = toolResults[tool.id];
                return (
                  <div key={tool.id} className="tool-card" onClick={() => !testing && executeToolTest(tool.id)}>
                    <div className="tool-card-icon" style={{ background: 'var(--bg-elevated)' }}>
                      <TIcon size={15} style={{ color: 'var(--accent-primary)' }} />
                    </div>
                    <div className="tool-card-name">{tool.name}</div>
                    <div className="tool-card-desc">{tool.description}</div>
                    {result && (
                      <div style={{ marginTop: 6, padding: '6px 8px', background: 'var(--bg-primary)', borderRadius: 'var(--r-xs)', fontSize: 10.5, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                        {JSON.stringify(result.result || result, null, 1).slice(0, 120)}
                      </div>
                    )}
                    <div style={{ marginTop: 8, fontSize: 11, fontWeight: 600, color: testing ? 'var(--accent-teal)' : 'var(--accent-primary)' }}>
                      {testing ? '⟳ Running…' : '▶ Test'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── AUTHENTICATION MODAL ────────────────────────────────────── */}
      {authModalOpen && (
        <div className="modal-overlay" onClick={() => setAuthModalOpen(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <div className="modal-header">
              <span className="modal-title">
                <LogIn size={17} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'var(--accent-primary)' }} />
                {authTab === 'login' ? 'User Sign In' : 'Create Account'}
              </span>
              <button className="modal-close" onClick={() => setAuthModalOpen(false)}><X size={14} /></button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 18, background: 'var(--bg-elevated)', padding: 4, borderRadius: 'var(--r-sm)' }}>
              <button 
                type="button"
                className="sidebar-footer-btn"
                style={{ flex: 1, textAlign: 'center', justifyContent: 'center', background: authTab === 'login' ? 'var(--accent-primary)' : 'transparent', color: authTab === 'login' ? '#fff' : 'var(--text-muted)' }}
                onClick={() => { setAuthTab('login'); setAuthError(''); }}
              >
                Sign In
              </button>
              <button 
                type="button"
                className="sidebar-footer-btn"
                style={{ flex: 1, textAlign: 'center', justifyContent: 'center', background: authTab === 'signup' ? 'var(--accent-primary)' : 'transparent', color: authTab === 'signup' ? '#fff' : 'var(--text-muted)' }}
                onClick={() => { setAuthTab('signup'); setAuthError(''); }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleLoginSubmit}>
              {authTab === 'signup' && (
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Divya" 
                    value={authName} 
                    onChange={e => setAuthName(e.target.value)} 
                    required 
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="admin@nexus.ai or name@example.com" 
                  value={authEmail} 
                  onChange={e => setAuthEmail(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••" 
                  value={authPassword} 
                  onChange={e => setAuthPassword(e.target.value)} 
                  required 
                />
              </div>

              {authError && (
                <div className="key-status err" style={{ marginBottom: 12 }}>
                  <X size={14} /> {authError}
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: 12 }}>
                {authTab === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div style={{ textAlign: 'center', margin: '14px 0 10px 0', fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Quick Access Roles</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button 
                type="button" 
                className="sidebar-footer-btn" 
                style={{ justifyContent: 'center', background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '8px 10px', fontSize: 12, fontWeight: 700 }}
                onClick={handleAdminLogin}
              >
                <ShieldAlert size={14} style={{ marginRight: 4 }} /> Admin Login
              </button>
              <button 
                type="button" 
                className="sidebar-footer-btn" 
                style={{ justifyContent: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border)', padding: '8px 10px', fontSize: 12 }}
                onClick={() => handleDemoUserLogin('user_varatha')}
              >
                <User size={14} style={{ marginRight: 4, color: 'var(--accent-primary)' }} /> User Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── USER PROFILE MODAL ────────────────────────────────────────── */}
      {profileModalOpen && currentUser && (
        <div className="modal-overlay" onClick={() => setProfileModalOpen(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
            <div className="modal-header">
              <span className="modal-title">
                <User size={17} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'var(--accent-primary)' }} />
                User Profile &amp; Account
              </span>
              <button className="modal-close" onClick={() => setProfileModalOpen(false)}><X size={14} /></button>
            </div>

            {!editProfileMode ? (
              <div>
                {/* Profile Overview */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, background: 'var(--bg-elevated)', padding: 14, borderRadius: 'var(--r-md)', border: '1px solid var(--border)' }}>
                  <img src={currentUser.avatar} alt="Avatar" style={{ width: 54, height: 54, borderRadius: '50%', background: 'var(--bg-tertiary)', border: '2px solid var(--accent-primary)' }} />
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{currentUser.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--accent-primary)', fontWeight: 600 }}>{currentUser.role}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                      <Mail size={11} /> {currentUser.email}
                    </div>
                  </div>
                </div>

                {currentUser.bio && (
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', background: 'var(--bg-primary)', padding: 12, borderRadius: 'var(--r-sm)', marginBottom: 16, border: '1px solid var(--border-subtle)', lineHeight: 1.5 }}>
                    "{currentUser.bio}"
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
                  <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Saved Chats</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-primary)' }}>{sessions.length}</div>
                  </div>
                  <div style={{ background: 'var(--bg-elevated)', padding: 10, borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Member Since</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{currentUser.joinedDate || 'Aug 2026'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }} onClick={() => setEditProfileMode(true)}>
                    <Edit3 size={14} /> Edit Profile
                  </button>
                  <button className="sidebar-footer-btn" style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '8px 14px' }} onClick={handleLogout}>
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              </div>
            ) : (
              /* Edit Profile Form */
              <form onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editName} 
                    onChange={e => setEditName(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Role / Job Title</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editRole} 
                    onChange={e => setEditRole(e.target.value)} 
                    placeholder="e.g. AI Engineer & Developer" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Bio Description</label>
                  <textarea 
                    className="form-input" 
                    style={{ height: 64, resize: 'none' }}
                    value={editBio} 
                    onChange={e => setEditBio(e.target.value)} 
                    placeholder="Brief intro about yourself..." 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Avatar Seed / URL</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editAvatar} 
                    onChange={e => setEditAvatar(e.target.value)} 
                    placeholder="https://..." 
                  />
                </div>

                <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                  <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Changes</button>
                  <button type="button" className="sidebar-footer-btn" onClick={() => setEditProfileMode(false)}>Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {/* ── ADMIN CONSOLE DASHBOARD MODAL ──────────────────────────────── */}
      {adminModalOpen && currentUser?.role === 'admin' && (
        <div className="modal-overlay" onClick={() => setAdminModalOpen(false)}>
          <div className="modal-panel" onClick={e => e.stopPropagation()} style={{ maxWidth: 840, width: '92vw' }}>
            <div className="modal-header">
              <span className="modal-title" style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldAlert size={18} /> Admin Control Center
              </span>
              <button className="modal-close" onClick={() => setAdminModalOpen(false)}><X size={14} /></button>
            </div>

            {/* Navigation Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
              <button 
                className="sidebar-footer-btn" 
                style={{ background: adminTab === 'chats' ? 'var(--accent-primary)' : 'var(--bg-elevated)', color: adminTab === 'chats' ? '#fff' : 'var(--text-muted)' }}
                onClick={() => setAdminTab('chats')}
              >
                <FileText size={13} /> User Chat Histories ({Object.keys(allUserChats).length})
              </button>
              <button 
                className="sidebar-footer-btn" 
                style={{ background: adminTab === 'users' ? 'var(--accent-primary)' : 'var(--bg-elevated)', color: adminTab === 'users' ? '#fff' : 'var(--text-muted)' }}
                onClick={() => setAdminTab('users')}
              >
                <Users size={13} /> Registered Users ({allUsers.length})
              </button>
              <button 
                className="sidebar-footer-btn" 
                style={{ background: adminTab === 'analytics' ? 'var(--accent-primary)' : 'var(--bg-elevated)', color: adminTab === 'analytics' ? '#fff' : 'var(--text-muted)' }}
                onClick={() => setAdminTab('analytics')}
              >
                <Activity size={13} /> System Analytics
              </button>
            </div>

            {/* TAB 1: USER CHAT HISTORIES */}
            {adminTab === 'chats' && (
              <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 14, minHeight: 380, maxHeight: '65vh', overflow: 'hidden' }}>
                {/* User List Sidebar */}
                <div style={{ background: 'var(--bg-primary)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', padding: 8, overflowY: 'auto' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>Select User</div>
                  {allUsers.map(u => {
                    const uChats = allUserChats[u.id] || [];
                    const active = u.id === selectedAdminUserId;
                    return (
                      <div 
                        key={u.id} 
                        onClick={() => { setSelectedAdminUserId(u.id); setSelectedAdminChatId(null); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 'var(--r-xs)', cursor: 'pointer', background: active ? 'var(--accent-primary)' : 'transparent', color: active ? '#fff' : 'var(--text-primary)', marginBottom: 4 }}
                      >
                        <img src={u.avatar} alt="u" style={{ width: 22, height: 22, borderRadius: '50%' }} />
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                          <div style={{ fontSize: 12, fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{u.name}</div>
                          <div style={{ fontSize: 10, opacity: 0.7 }}>{uChats.length} conversations</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* User Conversations & Messages Content */}
                <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', padding: 12, overflowY: 'auto' }}>
                  {(() => {
                    const activeUserObj = allUsers.find(u => u.id === selectedAdminUserId);
                    const userChats = allUserChats[selectedAdminUserId] || [];
                    const activeChat = userChats.find(c => c.id === selectedAdminChatId) || userChats[0];

                    if (!userChats.length) {
                      return <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', marginTop: 40 }}>No chat history recorded for this user yet.</div>;
                    }

                    return (
                      <div>
                        {/* Conversation Selector Tabs */}
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12, borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
                          {userChats.map(c => (
                            <button 
                              key={c.id} 
                              onClick={() => setSelectedAdminChatId(c.id)}
                              style={{ padding: '4px 10px', fontSize: 11, borderRadius: 14, border: '1px solid var(--border)', background: (activeChat && activeChat.id === c.id) ? 'var(--accent-primary)' : 'var(--bg-elevated)', color: (activeChat && activeChat.id === c.id) ? '#fff' : 'var(--text-secondary)', cursor: 'pointer' }}
                            >
                              {c.title || 'Untitled Session'} ({c.messages ? c.messages.length : 0})
                            </button>
                          ))}
                        </div>

                        {/* Selected Thread Messages */}
                        {activeChat && activeChat.messages && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 280, overflowY: 'auto', paddingRight: 6 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-primary)', marginBottom: 4 }}>
                              Thread: {activeChat.title}
                            </div>
                            {activeChat.messages.map((m, idx) => (
                              <div key={idx} style={{ background: m.role === 'user' ? 'rgba(56, 189, 248, 0.1)' : 'var(--bg-elevated)', padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: m.role === 'user' ? 'var(--accent-primary)' : 'var(--accent-teal)', marginBottom: 3, textTransform: 'uppercase' }}>
                                  {m.role === 'user' ? (activeUserObj ? activeUserObj.name : 'User') : 'Nexus AI Response'}
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                                  {m.content}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB 2: REGISTERED USERS */}
            {adminTab === 'users' && (
              <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: 'var(--text-primary)' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                      <th style={{ padding: '8px 12px' }}>User</th>
                      <th style={{ padding: '8px 12px' }}>Email</th>
                      <th style={{ padding: '8px 12px' }}>Role</th>
                      <th style={{ padding: '8px 12px' }}>Joined</th>
                      <th style={{ padding: '8px 12px' }}>Total Chats</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map(u => {
                      const chatCount = (allUserChats[u.id] || []).length;
                      return (
                        <tr key={u.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <img src={u.avatar} alt="u" style={{ width: 24, height: 24, borderRadius: '50%' }} />
                            <div>
                              <div style={{ fontWeight: 600 }}>{u.name}</div>
                              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{u.jobTitle}</div>
                            </div>
                          </td>
                          <td style={{ padding: '8px 12px', color: 'var(--text-secondary)' }}>{u.email}</td>
                          <td style={{ padding: '8px 12px' }}>
                            <span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 10, fontWeight: 700, background: u.role === 'admin' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(56, 189, 248, 0.2)', color: u.role === 'admin' ? '#f59e0b' : 'var(--accent-primary)' }}>
                              {u.role.toUpperCase()}
                            </span>
                          </td>
                          <td style={{ padding: '8px 12px', color: 'var(--text-muted)' }}>{u.joinedDate}</td>
                          <td style={{ padding: '8px 12px', fontWeight: 700 }}>{chatCount} chats</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* TAB 3: SYSTEM ANALYTICS */}
            {adminTab === 'analytics' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div style={{ background: 'var(--bg-elevated)', padding: 16, borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total Users Registered</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent-primary)', marginTop: 4 }}>{allUsers.length}</div>
                </div>
                <div style={{ background: 'var(--bg-elevated)', padding: 16, borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Active Chat Threads</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent-teal)', marginTop: 4 }}>
                    {Object.values(allUserChats).reduce((acc, curr) => acc + curr.length, 0)}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-elevated)', padding: 16, borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Backend Engine Status</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: serverOnline ? 'var(--success)' : 'var(--danger)', marginTop: 8 }}>
                    {serverOnline ? '● Live & Operational' : '● Disconnected'}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
