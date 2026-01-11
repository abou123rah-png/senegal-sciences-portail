import React, { useState, useMemo, useEffect } from 'react';
import { 
  Download, Search, Atom, Beaker, FileText, GraduationCap, 
  Menu, X, ChevronLeft, User, Printer, Sun, Moon 
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { DOCUMENTS } from './data';
import { DocumentContent } from './types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SenegalFlag = () => (
  <div className="flex h-10 w-16 overflow-hidden rounded shadow-sm border border-slate-200">
    <div className="bg-[#00853f] flex-1"></div>
    <div className="bg-[#fdef42] flex-1 flex items-center justify-center">
      <div className="w-2 h-2 bg-[#00853f] rotate-45 transform"></div>
    </div>
    <div className="bg-[#e31b23] flex-1"></div>
  </div>
);

const App: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<DocumentContent | null>(null);
  const [summaryText, setSummaryText] = useState<string>('Chargement du contenu...');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Dark mode avec persistance
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const filteredDocs = useMemo(() => {
    return DOCUMENTS.filter(doc => {
      const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  // Chargement du fichier TXT
  useEffect(() => {
    if (selectedDoc?.summaryFile) {
      fetch(`/texts/${selectedDoc.summaryFile}`)
        .then(response => {
          if (!response.ok) throw new Error('Erreur chargement TXT');
          return response.text();
        })
        .then(text => setSummaryText(text.trim()))
        .catch(error => {
          console.error(error);
          setSummaryText('Impossible de charger le contenu du document.');
        });
    } else {
      setSummaryText('Aucun contenu disponible pour ce document.');
    }
  }, [selectedDoc]);

  const categories = ['All', 'Physics', 'Chemistry', 'Exam'];

  const downloadPDF = (doc: DocumentContent) => {
    const pdf = new jsPDF();
    
    pdf.setFontSize(10);
    pdf.setTextColor(100);
    pdf.text("République du Sénégal - Ministère de l'Éducation Nationale", 20, 15);
    pdf.text(`Créateur: Doro Cissé | Portail Sénégal Sciences`, 20, 20);
    
    pdf.setDrawColor(0, 133, 63);
    pdf.line(20, 25, 190, 25);

    pdf.setFontSize(18);
    pdf.setTextColor(0);
    pdf.setFont("helvetica", "bold");
    pdf.text(doc.title, 20, 40);

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(80);
    pdf.text(`Catégorie: ${doc.category} | Niveau: ${doc.level}`, 20, 50);

    pdf.setFontSize(12);
    pdf.setTextColor(50);
    const splitText = pdf.splitTextToSize(summaryText || doc.content || '', 170);
    pdf.text(splitText, 20, 65);

    const pageCount = pdf.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++) {
        pdf.setPage(i);
        pdf.setFontSize(10);
        pdf.text(`Document généré par le portail de Doro Cissé - Page ${i}`, 105, 285, { align: 'center' });
    }

    pdf.save(`${doc.title.replace(/\s+/g, '_')}_Doro_Cisse.pdf`);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      darkMode 
        ? 'bg-slate-950 text-slate-100' 
        : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Navigation */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md border-b no-print transition-colors duration-300 ${
        darkMode 
          ? 'bg-slate-900/90 border-slate-700' 
          : 'bg-white/90 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => setSelectedDoc(null)}>
              <SenegalFlag />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 via-yellow-500 to-red-600 bg-clip-text text-transparent">
                  Sénégal Sciences
                </h1>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Par Doro Cissé
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setSelectedDoc(null); }}
                  className={`text-sm font-semibold transition-all ${
                    activeCategory === cat 
                      ? 'text-emerald-500 border-b-2 border-yellow-400 pb-1' 
                      : darkMode 
                        ? 'text-slate-300 hover:text-emerald-400' 
                        : 'text-slate-600 hover:text-emerald-500'
                  }`}
                >
                  {cat === 'All' ? 'Tous' : cat === 'Physics' ? 'Physique' : cat === 'Chemistry' ? 'Chimie' : 'Examens'}
                </button>
              ))}
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-600 mx-2"></div>

              {/* Dark mode toggle */}
              <button
                onClick={() => setDarkMode(prev => !prev)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Changer le thème"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${
                darkMode 
                  ? 'text-emerald-400 bg-emerald-950/50 border-emerald-800' 
                  : 'text-emerald-800 bg-emerald-50 border-emerald-100'
              } border`}>
                <User size={14} />
                <span>Doro Cissé</span>
              </div>
            </div>

            <div className="md:hidden flex items-center gap-3">
              <button onClick={() => setDarkMode(prev => !prev)} className="p-2">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4 space-y-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setIsMenuOpen(false); setSelectedDoc(null); }}
                className="block w-full text-left py-2 font-medium text-slate-600 dark:text-slate-300"
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      {!selectedDoc && (
        <div className="relative overflow-hidden bg-[#00853f] py-12 sm:py-16 px-4 no-print">
          <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
          <div className="max-w-4xl mx-auto relative text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
              Portail Pédagogique <br/>
              <span className="text-yellow-300">Sciences Physiques & Chimie</span>
            </h2>
            
            <div className="relative max-w-xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-emerald-300" size={20} />
              </div>
              <input
                type="text"
                placeholder="Rechercher une leçon, un exercice..."
                className="block w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-2xl focus:ring-4 focus:ring-yellow-400/50 transition-all text-lg bg-white/90 dark:bg-slate-800 dark:text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        {selectedDoc ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Barre d'outils */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 sm:gap-4 no-print flex-wrap">
              <button 
                onClick={() => setSelectedDoc(null)}
                className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-bold transition-colors bg-white dark:bg-slate-800 px-4 py-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700"
              >
                <ChevronLeft size={20} />
                Retour
              </button>
              
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <button 
                  onClick={() => window.print()}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                  <Printer size={18} />
                  Imprimer
                </button>

                <button 
                  onClick={() => downloadPDF(selectedDoc)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-emerald-600 text-white px-5 py-2 rounded-xl shadow-lg hover:bg-emerald-700 transition-all font-bold"
                >
                  <Download size={18} />
                  PDF stylé
                </button>

                {selectedDoc.pdfFile && (
                  <a
                    href={`/pdfs/${selectedDoc.pdfFile}`}
                    download={selectedDoc.pdfFile}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl shadow-lg hover:bg-blue-700 transition-all font-bold"
                  >
                    <Download size={18} />
                    PDF original
                  </a>
                )}

                {selectedDoc.summaryFile && (
                  <a
                    href={`/texts/${selectedDoc.summaryFile}`}
                    download={selectedDoc.summaryFile}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-xl shadow-lg hover:bg-purple-700 transition-all font-bold"
                  >
                    <Download size={18} />
                    Télécharger TXT
                  </a>
                )}
              </div>
            </div>

            {/* Contenu du document */}
            <div className="bg-white dark:bg-slate-800 mx-auto max-w-[900px] shadow-2xl rounded-lg border border-slate-200 dark:border-slate-600 overflow-hidden print:shadow-none print:border-none">
              <div className="p-8 sm:p-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 border-b-4 border-emerald-600">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                  <div className="font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide text-sm">
                    RÉPUBLIQUE DU SÉNÉGAL<br/>
                    MINISTÈRE DE L'ÉDUCATION NATIONALE<br/>
                    ACADÉMIE DE PIKINE-GUÉDIAWAYE
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-600 dark:text-slate-400 uppercase text-sm">Année Scolaire 2025/2026</div>
                    <div className="text-emerald-700 dark:text-emerald-400 font-bold mt-1">Créateur : Doro Cissé</div>
                  </div>
                </div>
                
                <div className="text-center">
                  <span className="inline-block px-5 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 text-sm font-bold uppercase mb-4 tracking-wider">
                    {selectedDoc.category === 'Exam' ? 'Évaluation' : 'Cours / Fiche'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
                    {selectedDoc.title}
                  </h2>
                  <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-slate-700 dark:text-slate-300 font-medium text-sm">
                    <span>Niveau : {selectedDoc.level}</span>
                    <span>Matière : Sciences Physiques</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 sm:p-10 md:p-12 lg:p-16 bg-white dark:bg-slate-800">
                <div className="prose prose-slate dark:prose-invert max-w-none leading-relaxed text-base sm:text-lg">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {summaryText}
                  </ReactMarkdown>
                </div>

                <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 dark:border-slate-600 flex flex-col sm:flex-row justify-between items-center text-slate-500 dark:text-slate-400 text-sm italic gap-4">
                  <span>Document pédagogique – Reproduction autorisée à des fins éducatives</span>
                  <div className="flex items-center gap-3 opacity-70">
                    <SenegalFlag />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-6 sm:py-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-400 w-2 h-8 rounded-full"></div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">
                  Bibliothèque Numérique
                </h3>
              </div>
              <p className="bg-white dark:bg-slate-800 px-4 py-2 rounded-full text-slate-500 dark:text-slate-400 text-sm font-bold border border-slate-200 dark:border-slate-600 shadow-sm">
                {filteredDocs.length} documents disponibles
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredDocs.map((doc) => (
                <div 
                  key={doc.id}
                  className="group bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-600 p-5 sm:p-6 transition-all duration-300 cursor-pointer relative overflow-hidden"
                  onClick={() => setSelectedDoc(doc)}
                >
                  <div className={`absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 -mr-8 -mt-8 sm:-mr-10 sm:-mt-10 rounded-full opacity-10 transition-transform group-hover:scale-150 ${
                    doc.category === 'Physics' ? 'bg-emerald-500' : 
                    doc.category === 'Chemistry' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>

                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div className={`p-3 rounded-xl ${
                      doc.category === 'Physics' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 
                      doc.category === 'Chemistry' ? 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' : 
                      'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}>
                      {doc.category === 'Physics' ? <Atom size={24} /> : 
                       doc.category === 'Chemistry' ? <Beaker size={24} /> : 
                       <FileText size={24} />}
                    </div>
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-600 px-2 py-1 rounded uppercase">
                      {doc.level}
                    </span>
                  </div>
                  
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {doc.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3 mb-6">
                    {doc.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
                    <span className="text-emerald-600 dark:text-emerald-400 font-black text-xs uppercase flex items-center gap-1">
                      Ouvrir <ChevronLeft className="rotate-180" size={14} />
                    </span>
                    <div className="flex gap-3">
                      <Download size={16} className="text-slate-400 dark:text-slate-500 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredDocs.length === 0 && (
              <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-600">
                <Search size={48} className="mx-auto text-slate-200 dark:text-slate-600 mb-4" />
                <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 uppercase">Aucun document</h4>
                <p className="text-slate-500 dark:text-slate-400 font-medium">Réessayez avec d'autres mots-clés.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-3">
                <SenegalFlag />
                <h2 className="text-2xl font-black uppercase tracking-tighter">Sénégal Sciences</h2>
              </div>
              <p className="text-slate-400 text-sm text-center md:text-left max-w-sm">
                Ressources gratuites pour les lycées du Sénégal.<br/>
                Une initiative pour l'excellence académique.
              </p>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center md:text-right">
                <p className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-1">Responsable du contenu</p>
                <h3 className="text-xl font-bold mb-1">Doro Cissé</h3>
                <p className="text-slate-400 text-xs italic">Professeur de Sciences Physiques</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            <span>© 2024 SÉNÉGAL SCIENCES</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-emerald-400">Mentions Légales</a>
              <a href="#" className="hover:text-yellow-400">Pikine-Guédiawaye</a>
              <a href="#" className="hover:text-red-400">Thiaroye</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;