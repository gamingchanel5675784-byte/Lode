import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Search, Plus, Hash, Layers, 
  Database, FileCode, FileJson, Sparkles
} from 'lucide-react';
import { SnippetCard } from './components/SnippetCard';
import { initialSnippets, categories, Category } from './data/snippets';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'React': return <Layers className="w-4 h-4" />;
    case 'TypeScript': return <FileCode className="w-4 h-4" />;
    case 'CSS': return <Hash className="w-4 h-4" />;
    case 'Python': return <Database className="w-4 h-4" />;
    case 'Node.js': return <FileJson className="w-4 h-4" />;
    default: return <Code2 className="w-4 h-4" />;
  }
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSnippets = useMemo(() => {
    return initialSnippets.filter(snippet => {
      const matchesCategory = activeCategory === 'All' || snippet.category === activeCategory;
      const matchesSearch = snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            snippet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            snippet.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="h-screen w-full flex bg-slate-950 overflow-hidden relative">
      {/* Ambient 3D Glowing Backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
         <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full"
         />
         <motion.div 
            animate={{ 
              rotate: -360,
              scale: [1, 1.5, 1]
            }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full"
         />
      </div>

      {/* Sidebar - Glassmorphic */}
      <aside className="w-64 border-r border-slate-800/50 bg-slate-950/50 backdrop-blur-2xl flex flex-col hidden md:flex z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-[1px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
              <Code2 className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
            CodeVault 3D
          </span>
        </div>

        <div className="px-4 pb-6">
          <button className="w-full relative group overflow-hidden flex items-center justify-center gap-2 bg-slate-800 text-white px-4 py-3 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98] border border-slate-700">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Plus className="w-4 h-4 relative z-10" />
            <span className="relative z-10">New Snippet</span>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
             <Sparkles className="w-3 h-3 text-indigo-400" /> Categories
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                activeCategory === category
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {activeCategory === category && (
                <motion.div layoutId="activeTab" className="absolute inset-0 bg-indigo-500/20 border border-indigo-500/30 rounded-xl" />
              )}
              <span className="relative z-10 flex items-center gap-3">
                {getCategoryIcon(category)}
                {category}
              </span>
              <span className={`relative z-10 ml-auto text-xs px-2 py-0.5 rounded-full ${
                 activeCategory === category ? 'bg-indigo-500/30 text-indigo-200' : 'bg-slate-800 text-slate-500'
              }`}>
                {category === 'All' 
                  ? initialSnippets.length 
                  : initialSnippets.filter(s => s.category === category).length}
              </span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800/50">
           <div className="flex items-center gap-3 px-2 py-2 bg-slate-900/50 rounded-xl border border-slate-800/50 backdrop-blur-sm">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold shadow-lg shadow-indigo-500/20">
                FA
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-200">Fuego AI</span>
                <span className="text-[10px] text-indigo-400 font-medium uppercase tracking-wider">Pro Plan</span>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 z-10 h-full relative">
        {/* Header */}
        <header className="bg-transparent p-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 z-20">
          <div>
            <motion.h1 
              key={activeCategory}
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3"
            >
              {activeCategory === 'All' ? 'All Snippets' : `${activeCategory} Vault`}
            </motion.h1>
            <p className="text-sm text-slate-400 mt-2 font-medium">Manage your spatial code inventory</p>
          </div>

          <div className="relative w-full sm:w-80 group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
              <input
                type="text"
                placeholder="Search holograms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-xl"
              />
            </div>
          </div>
        </header>

        {/* Snippets Grid Area */}
        <div className="px-6 md:px-10 pb-10 flex-1 overflow-y-auto z-10">
          {filteredSnippets.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8 pb-20"
            >
              <AnimatePresence mode='popLayout'>
                {filteredSnippets.map((snippet) => (
                  <SnippetCard key={snippet.id} snippet={snippet} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6"
            >
              {/* Empty State 3D Graphic */}
              <div className="relative w-32 h-32 perspective-1200">
                <motion.div 
                  animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full preserve-3d relative"
                >
                  {[0, 1, 2, 3].map((i) => (
                    <div 
                      key={i} 
                      className="absolute inset-0 border-2 border-indigo-500/30 rounded-2xl"
                      style={{ transform: `rotateX(${i * 45}deg) rotateY(${i * 45}deg)` }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Search className="w-10 h-10 text-indigo-400" />
                  </div>
                </motion.div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Void Detected</h3>
                <p className="text-slate-400 mt-2 max-w-sm">No spatial data matches your current query matrix. Try altering your parameters.</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
