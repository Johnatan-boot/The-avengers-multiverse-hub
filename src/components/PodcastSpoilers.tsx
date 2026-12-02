import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Radio, ShieldAlert, Lock, Unlock, Calendar, Clock, ChevronRight } from 'lucide-react';
import { PODCAST_EPISODES, MAJOR_SPOILERS } from '../constants';
import { cn } from '../lib/utils';

export const PodcastSpoilers: React.FC = () => {
  const [activeEpisode, setActiveEpisode] = useState<string | null>(null);
  const [unlockedSpoilers, setUnlockedSpoilers] = useState<string[]>([]);

  const toggleSpoiler = (id: string) => {
    if (unlockedSpoilers.includes(id)) {
      setUnlockedSpoilers(unlockedSpoilers.filter(sid => sid !== id));
    } else {
      setUnlockedSpoilers([...unlockedSpoilers, id]);
    }
  };

  return (
    <section id="podcasts" className="py-24 bg-doom-dark relative overflow-hidden">
      {/* Background Tech Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-px bg-gradient-to-l from-doom-accent/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-px bg-gradient-to-r from-doom-accent/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-doom-accent/10 border border-doom-accent/30 rounded-full text-doom-accent text-xs font-mono uppercase tracking-widest"
            >
              <Radio className="w-3 h-3 animate-pulse" />
              Transmissão de Latveria
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase italic tracking-tighter">
              Podcast & <span className="text-doom-accent">Spoilers</span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-sm max-w-sm text-right">
            Sincronização de dados multiversais em tempo real. Aviso: Nível de spoiler crítico detectado.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Podcasts List */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-display font-bold text-white uppercase tracking-widest flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-doom-accent" />
              Episódios Recentes
            </h3>
            
            {PODCAST_EPISODES.map((ep, index) => (
              <motion.div
                key={ep.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "group relative p-6 bg-doom-dark/50 border border-white/5 rounded-2xl hover:border-doom-accent/40 transition-all duration-500",
                  activeEpisode === ep.id && "bg-doom-accent/5 border-doom-accent/30"
                )}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={ep.image} alt={ep.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-doom-dark/40 group-hover:bg-transparent transition-colors" />
                    <button 
                      onClick={() => setActiveEpisode(activeEpisode === ep.id ? null : ep.id)}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-12 h-12 bg-doom-accent rounded-full flex items-center justify-center text-doom-dark scale-90 group-hover:scale-100 transition-transform">
                        {activeEpisode === ep.id ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
                      </div>
                    </button>
                  </div>

                  <div className="flex-grow space-y-3">
                    <div className="flex flex-wrap gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {ep.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {ep.duration}</span>
                    </div>
                    <h4 className="text-2xl font-display font-bold text-white group-hover:text-doom-accent transition-colors">
                      {ep.title}
                    </h4>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {ep.description}
                    </p>
                    <div className="flex gap-2 pt-2">
                      {ep.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Audio Visualizer (shown when active) */}
                <AnimatePresence>
                  {activeEpisode === ep.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-6"
                    >
                      <div className="pt-6 border-t border-doom-accent/20 flex items-center gap-4">
                        <div className="flex gap-1 h-8 items-end">
                          {[...Array(24)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [8, Math.random() * 24 + 8, 8] }}
                              transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                              className="w-1 bg-doom-accent/60 rounded-full"
                            />
                          ))}
                        </div>
                        <div className="flex-grow h-1 bg-white/10 rounded-full relative overflow-hidden">
                          <motion.div 
                            animate={{ x: ['-100%', '0%'] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 bg-doom-accent w-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Spoilers/Leak Center */}
          <div className="space-y-8">
            <h3 className="text-xl font-display font-bold text-white uppercase tracking-widest flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-red-500" />
              Arquivos de Elite
            </h3>

            <div className="space-y-6">
              {MAJOR_SPOILERS.map((spoiler, index) => {
                const isUnlocked = unlockedSpoilers.includes(spoiler.id);
                return (
                  <motion.div
                    key={spoiler.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      "group relative p-6 rounded-2xl border transition-all duration-500",
                      isUnlocked 
                        ? "bg-red-500/5 border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.1)]" 
                        : "bg-white/5 border-white/10"
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <span className={cn(
                          "text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded",
                          isUnlocked ? "bg-red-500/20 text-red-500" : "bg-white/10 text-gray-400"
                        )}>
                          {spoiler.category}
                        </span>
                        <h4 className="text-lg font-display font-bold text-white">
                          {spoiler.title}
                        </h4>
                      </div>
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center border transition-colors",
                        isUnlocked ? "bg-red-500 border-red-400 text-white" : "border-white/10 text-gray-500"
                      )}>
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-xl bg-black/40 min-h-[80px]">
                      <AnimatePresence mode="wait">
                        {isUnlocked ? (
                          <motion.p
                            key="content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-sm text-gray-300 p-4 leading-relaxed italic"
                          >
                            {spoiler.content}
                          </motion.p>
                        ) : (
                          <motion.div
                            key="locked"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4"
                          >
                            <div className="flex gap-2">
                              {[...Array(12)].map((_, i) => (
                                <div key={i} className="w-1 h-3 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                              ))}
                            </div>
                            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Acesso Negado - Rastreando Protocolo</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      onClick={() => toggleSpoiler(spoiler.id)}
                      className={cn(
                        "mt-4 w-full py-3 rounded-xl font-mono text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all",
                        isUnlocked 
                          ? "bg-red-500/20 text-red-500 border border-red-500/30 hover:bg-red-500/30"
                          : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                      )}
                    >
                      {isUnlocked ? (
                        <>
                          <Unlock className="w-3 h-3" />
                          Codificar Arquivo
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          Interceptar Dados
                        </>
                      )}
                    </button>
                    
                    {/* Floating Danger Badge */}
                    <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-red-600 text-white text-[8px] font-bold rounded-sm animate-bounce">
                      {spoiler.dangerLevel}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Newsletter/Theory Submission */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-doom-accent/20 to-transparent border border-doom-accent/20 space-y-4">
              <h4 className="text-xl font-display font-black text-white uppercase italic">Envie sua Teoria</h4>
              <p className="text-xs text-gray-400 font-mono">Nossos algoritmos de Latveria processarão sua visão do Multiverso.</p>
              <div className="flex border border-white/10 rounded-xl overflow-hidden focus-within:border-doom-accent transition-colors">
                <input 
                  type="text" 
                  placeholder="Seu Stark ID..."
                  className="w-full bg-black/40 border-none px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:ring-0"
                />
                <button className="bg-doom-accent px-4 text-doom-dark">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
