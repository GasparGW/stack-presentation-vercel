import React, { useState, useEffect } from 'react';

const StackPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animateIn, setAnimateIn] = useState(true);
  const totalSlides = 9;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setAnimateIn(false);
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setAnimateIn(true);
      }, 200);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setAnimateIn(false);
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setAnimateIn(true);
      }, 200);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Slide 0: Título
  const TitleSlide = () => (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="text-xs tracking-widest uppercase text-teal-400 mb-4">Introduccion a Data Warehousing</div>
      <h1 className="text-4xl md:text-5xl font-semibold text-slate-200 mb-6">Stack Tecnologico y Flujo de Trabajo</h1>
      <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mb-6"></div>
      <div className="text-lg text-slate-400 mb-8">Arquitectura Cloud para Data Warehouse</div>
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {['PostgreSQL', 'Supabase', 'React', 'Vercel'].map(tech => (
          <span key={tech} className="px-4 py-2 border border-teal-400 rounded text-teal-400 text-sm bg-teal-400/5">{tech}</span>
        ))}
      </div>
      <div className="text-slate-500">Gaspar Almada</div>
    </div>
  );

  // Slide 1: Arquitectura General
  const ArchitectureSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-8 text-center">Arquitectura General del Sistema</h2>
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-8">
        {[
          { icon: '📄', label: 'Fuente', sub: 'CSV / Northwind' },
          { icon: '→', isArrow: true },
          { icon: '🗄️', label: 'Supabase', sub: 'PostgreSQL Cloud', highlight: true },
          { icon: '→', isArrow: true },
          { icon: '⚛️', label: 'React', sub: 'Dashboards' },
          { icon: '→', isArrow: true },
          { icon: '▲', label: 'Vercel', sub: 'Deployment' },
        ].map((item, i) => item.isArrow ? (
          <span key={i} className="text-teal-400 text-2xl px-2">→</span>
        ) : (
          <div key={i} className={`p-4 rounded-lg text-center min-w-[100px] ${item.highlight ? 'bg-teal-500/20 border-2 border-teal-500' : 'bg-slate-800/50 border border-slate-700'}`}>
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="text-sm font-semibold text-slate-200">{item.label}</div>
            <div className="text-xs text-slate-400">{item.sub}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto">
        {[
          'Los datos CSV se cargan mediante scripts SQL en Supabase',
          'PostgreSQL procesa las 7 capas del Data Warehouse',
          'React consulta datos en tiempo real via API REST',
          'Vercel despliega automaticamente desde GitHub'
        ].map((text, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
            <span className="w-7 h-7 rounded-full bg-teal-400 text-slate-900 flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</span>
            <span className="text-sm text-slate-300">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // Slide 2: Supabase
  const SupabaseSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">Supabase + PostgreSQL</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
            <h3 className="text-teal-400 font-semibold mb-2">Que es Supabase</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Plataforma Backend-as-a-Service que provee una instancia de PostgreSQL completa en la nube, con API REST automatica y panel de administracion.</p>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
            <h3 className="text-teal-400 font-semibold mb-2">Por que lo elegimos</h3>
            <ul className="text-slate-400 text-sm space-y-1">
              <li>• PostgreSQL 17.6 completo sin limitaciones</li>
              <li>• API REST generada automaticamente</li>
              <li>• Tier gratuito suficiente para el proyecto</li>
              <li>• Panel SQL integrado para desarrollo</li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
            <div className="bg-slate-800 px-4 py-2 text-xs text-teal-400 font-semibold">Conexion desde React</div>
            <pre className="p-4 text-xs text-slate-300 font-mono overflow-auto">{`import { createClient } from 
  '@supabase/supabase-js'

const supabase = createClient(
  'https://xxx.supabase.co',
  'public-anon-key'
)

const { data } = await supabase
  .from('dwa_fact_ventas')
  .select('*')`}</pre>
          </div>
          <div className="flex gap-3">
            {[{ n: '7', l: 'Capas DW' }, { n: '44', l: 'Tablas' }, { n: '3,311', l: 'Registros' }].map(s => (
              <div key={s.l} className="flex-1 bg-slate-800/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-teal-400">{s.n}</div>
                <div className="text-xs text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Slide 3: 7 Capas
  const LayersSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">Las 7 Capas del Data Warehouse</h2>
      <div className="flex flex-wrap justify-center gap-3 mb-4">
        {[
          { name: 'TXT', desc: 'Staging texto crudo', color: 'bg-red-500' },
          { name: 'TMP', desc: 'Staging tipado', color: 'bg-orange-500' },
          { name: 'DWM', desc: 'Modelo dimensional', color: 'bg-yellow-500' },
        ].map(layer => (
          <div key={layer.name} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 min-w-[130px] text-center" style={{ borderTopWidth: '4px', borderTopColor: layer.color.replace('bg-', '').includes('red') ? '#ef4444' : layer.color.includes('orange') ? '#f97316' : '#eab308' }}>
            <span className={`inline-block px-3 py-1 rounded text-xs font-bold text-slate-900 mb-2 ${layer.color}`}>{layer.name}</span>
            <div className="text-sm text-slate-300">{layer.desc}</div>
          </div>
        ))}
      </div>
      <div className="text-center text-teal-400 text-2xl mb-4">↓ Flujo ETL ↓</div>
      <div className="flex flex-wrap justify-center gap-3">
        {[
          { name: 'DWA', desc: 'Capa analitica', color: 'bg-green-500', meta: '1 Fact + 9 Dims' },
          { name: 'DWE', desc: 'Enriquecimiento', color: 'bg-blue-500', meta: 'Agregaciones' },
          { name: 'MET', desc: 'Metadatos', color: 'bg-purple-500', meta: '306 atributos' },
          { name: 'DQM', desc: 'Calidad datos', color: 'bg-pink-500', meta: '100% calidad' },
        ].map(layer => (
          <div key={layer.name} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 min-w-[130px] text-center" style={{ borderTopWidth: '4px', borderTopColor: layer.color.includes('green') ? '#22c55e' : layer.color.includes('blue') ? '#3b82f6' : layer.color.includes('purple') ? '#a855f7' : '#ec4899' }}>
            <span className={`inline-block px-3 py-1 rounded text-xs font-bold text-slate-900 mb-2 ${layer.color}`}>{layer.name}</span>
            <div className="text-sm text-slate-300">{layer.desc}</div>
            <div className="text-xs text-slate-500 mt-1">{layer.meta}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // Slide 4: Vercel
  const VercelSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-8 text-center">Vercel: Deployment Automatizado</h2>
      <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
        {[
          { icon: '📁', label: 'GitHub', sub: 'Repositorio' },
          { arrow: true, text: 'git push' },
          { icon: '▲', label: 'Vercel', sub: 'Build + Deploy' },
          { arrow: true, text: 'CDN Global' },
          { icon: '🌐', label: 'Usuarios', sub: 'Acceso Web' },
        ].map((item, i) => item.arrow ? (
          <div key={i} className="text-center">
            <div className="text-teal-400 text-2xl">→</div>
            <div className="text-xs text-teal-400">{item.text}</div>
          </div>
        ) : (
          <div key={i} className="text-center p-4">
            <div className="text-3xl mb-2">{item.icon}</div>
            <div className="font-semibold text-slate-200">{item.label}</div>
            <div className="text-xs text-slate-400">{item.sub}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {[
          { badge: 'CI/CD', text: 'Cada push a main dispara build automatico' },
          { badge: 'Preview', text: 'URLs de preview para cada branch' },
          { badge: 'SSL', text: 'HTTPS automatico en todos los dominios' },
        ].map(f => (
          <div key={f.badge} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <span className="bg-teal-400 text-slate-900 px-2 py-1 rounded text-xs font-bold">{f.badge}</span>
            <span className="text-sm text-slate-400">{f.text}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // Slide 5: React
  const ReactSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">React: Dashboards Interactivos</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
            <h3 className="text-teal-400 font-semibold mb-3">Componentes Desarrollados</h3>
            <div className="space-y-2">
              {['Dashboard Ejecutivo con KPIs', 'Explorador de Datos DWA', 'Modelo ER Interactivo', 'Monitor de Calidad DQM', 'Presentaciones Navegables'].map(c => (
                <div key={c} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-teal-400"></span>{c}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['React 18', 'Tailwind CSS', 'Recharts', 'Supabase SDK'].map(t => (
              <span key={t} className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-blue-400 text-xs">{t}</span>
            ))}
          </div>
        </div>
        <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 border-b border-slate-700">
            <span className="w-3 h-3 rounded-full bg-slate-600"></span>
            <span className="w-3 h-3 rounded-full bg-slate-600"></span>
            <span className="w-3 h-3 rounded-full bg-slate-600"></span>
            <span className="text-xs text-slate-500 ml-2">Dashboard Northwind DW</span>
          </div>
          <div className="p-4">
            <div className="flex gap-3 mb-4">
              {[{ v: '$1.35M', l: 'Ventas' }, { v: '830', l: 'Ordenes' }, { v: '91', l: 'Clientes' }].map(k => (
                <div key={k.l} className="flex-1 bg-slate-800/50 rounded p-3 text-center">
                  <div className="text-lg font-bold text-teal-400">{k.v}</div>
                  <div className="text-xs text-slate-500">{k.l}</div>
                </div>
              ))}
            </div>
            <div className="bg-slate-800/30 rounded p-3 h-16 flex items-end justify-around">
              {[40, 65, 45, 80, 60, 90, 70].map((h, i) => (
                <div key={i} className="w-4 bg-teal-400/60 rounded-t" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Slide 6: Conexión
  const ConnectionSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">Conexion en Tiempo Real</h2>
      <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
        <div className="text-center p-5 bg-slate-800/50 border border-slate-700 rounded-xl">
          <div className="text-3xl mb-2">⚛️</div>
          <div className="font-semibold text-slate-200">React App</div>
          <code className="text-xs text-teal-400">useEffect + fetch</code>
        </div>
        <div className="text-center">
          <div className="text-teal-400 mb-1">→ HTTPS Request →</div>
          <div className="text-green-400">← JSON Response ←</div>
        </div>
        <div className="text-center p-5 bg-slate-800/50 border border-slate-700 rounded-xl">
          <div className="text-3xl mb-2">🗄️</div>
          <div className="font-semibold text-slate-200">Supabase API</div>
          <code className="text-xs text-teal-400">PostgREST</code>
        </div>
      </div>
      <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden max-w-2xl mx-auto">
        <div className="bg-slate-800 px-4 py-2 text-xs text-teal-400 font-semibold">Ejemplo: Carga de Datos en Dashboard</div>
        <pre className="p-4 text-xs text-slate-300 font-mono overflow-auto">{`const [ventas, setVentas] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    const { data, error } = await supabase
      .from('dwa_fact_ventas')
      .select('*, dwa_dim_cliente(*), dwa_dim_producto(*)')
      .order('fecha_orden', { ascending: false });
    
    if (!error) setVentas(data);
  };
  fetchData();
}, []);`}</pre>
      </div>
    </div>
  );

  // Slide 7: Flujo E2E
  const FlowSlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">Flujo de Datos End-to-End</h2>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { n: '1', icon: '📄', label: 'CSV Source', desc: 'Archivos Northwind' },
          { n: '2', icon: '💻', label: 'SQL Scripts', desc: '27 scripts ETL' },
          { n: '3', icon: '🗄️', label: '7 Capas DW', desc: 'TXT a DQM' },
          { n: '4', icon: '📊', label: 'React Dashboard', desc: 'Visualizacion' },
          { n: '5', icon: '👤', label: 'Usuario Final', desc: 'Analisis negocio' },
        ].map((step, i, arr) => (
          <React.Fragment key={step.n}>
            <div className="text-center p-3 relative">
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-teal-400 text-slate-900 text-xs font-bold flex items-center justify-center">{step.n}</span>
              <div className="text-2xl mb-1">{step.icon}</div>
              <div className="text-sm font-semibold text-slate-200">{step.label}</div>
              <div className="text-xs text-slate-500">{step.desc}</div>
            </div>
            {i < arr.length - 1 && <span className="text-teal-400 text-xl">→</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {[
          { v: '3,311', l: 'Registros procesados' },
          { v: '100%', l: 'Calidad de datos' },
          { v: '<100ms', l: 'Latencia API' },
        ].map(m => (
          <div key={m.l} className="text-center p-5 bg-slate-800/50 border border-slate-700 rounded-lg">
            <div className="text-3xl font-bold text-teal-400">{m.v}</div>
            <div className="text-sm text-slate-500">{m.l}</div>
          </div>
        ))}
      </div>
    </div>
  );

  // Slide 8: Resumen
  const SummarySlide = () => (
    <div className="p-6">
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-6 text-center">Stack Tecnologico: Resumen</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: '🗄️', title: 'Supabase', desc: 'PostgreSQL cloud con API REST. Almacena las 7 capas del DW.' },
          { icon: '▲', title: 'Vercel', desc: 'Deployment con CI/CD. Despliega desde GitHub con SSL.' },
          { icon: '⚛️', title: 'React', desc: 'Dashboards interactivos. Datos en tiempo real.' },
          { icon: '📁', title: 'GitHub', desc: 'Control de versiones. Integracion con Vercel.' },
        ].map(card => (
          <div key={card.title} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 text-center">
            <div className="text-3xl mb-3">{card.icon}</div>
            <h3 className="font-semibold text-slate-200 mb-2">{card.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
      <div className="text-center">
        <div className="inline-block px-6 py-3 bg-gradient-to-r from-teal-500/20 to-teal-600/20 border border-teal-400 rounded-lg">
          <span className="text-teal-400 font-medium">Arquitectura moderna, escalable y completamente cloud-native</span>
        </div>
      </div>
    </div>
  );

  const slides = [TitleSlide, ArchitectureSlide, SupabaseSlide, LayersSlide, VercelSlide, ReactSlide, ConnectionSlide, FlowSlide, SummarySlide];
  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(100,255,218,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,255,218,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>
      
      {/* Slide content */}
      <div className="relative min-h-screen flex items-center justify-center pb-20" style={{
        opacity: animateIn ? 1 : 0,
        transform: animateIn ? 'translateX(0)' : 'translateX(20px)',
        transition: 'all 0.3s ease-out'
      }}>
        <div className="w-full max-w-5xl">
          <CurrentSlideComponent />
        </div>
      </div>
      
      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-800/90 backdrop-blur px-6 py-3 rounded-full border border-slate-700">
        <button onClick={prevSlide} disabled={currentSlide === 0} className="text-teal-400 disabled:opacity-30 hover:text-teal-300 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <span className="text-slate-400 text-sm font-mono min-w-[60px] text-center">{currentSlide + 1} / {totalSlides}</span>
        <button onClick={nextSlide} disabled={currentSlide === totalSlides - 1} className="text-teal-400 disabled:opacity-30 hover:text-teal-300 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      
      {/* Progress bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-slate-800">
        <div className="h-full bg-teal-400 transition-all duration-300" style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}></div>
      </div>
      
      {/* Hint */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 text-xs text-slate-600">
        Flechas del teclado para navegar
      </div>
    </div>
  );
};

export default StackPresentation;
