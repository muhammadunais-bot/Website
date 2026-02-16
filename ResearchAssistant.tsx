
import React from 'react';
import { ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import { Article } from '../types';
import { ArrowRight } from 'lucide-react';

interface HomeProps {
  onArticleClick: (article: Article) => void;
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onArticleClick, onNavigate }) => {
  const featured = ARTICLES[0];
  const others = ARTICLES.slice(1, 4);

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold serif-title text-stone-900 leading-[1.1]">
              The Intersection of <br />
              <span className="italic text-stone-600">Text, Language, & Meaning.</span>
            </h1>
            <p className="text-lg text-stone-600 max-w-xl leading-relaxed">
              HumanitiesRead is a research platform for students and emerging scholars who want to move beyond surface-level reading and writing.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => onNavigate('archive')}
                className="bg-stone-900 text-white px-8 py-3 font-medium hover:bg-stone-800 transition-colors flex items-center group"
              >
                Explore Archive
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate('about')}
                className="border border-stone-300 text-stone-900 px-8 py-3 font-medium hover:bg-stone-50 transition-colors"
              >
                Our Philosophy
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="aspect-[4/3] bg-stone-200 overflow-hidden shadow-2xl rotate-2">
              <img src="https://picsum.photos/id/119/1200/900" alt="Academic Setting" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 aspect-square w-48 bg-stone-900 p-6 shadow-xl -rotate-3 flex flex-col justify-end">
              <span className="text-stone-400 text-xs uppercase tracking-widest mb-1">Editor's Pick</span>
              <span className="text-white font-bold serif-title leading-tight">Architecture of Silence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8 border-b border-stone-200 pb-4">
          <h2 className="text-3xl font-bold serif-title text-stone-900">Recent Publications</h2>
          <button 
            onClick={() => onNavigate('archive')}
            className="text-stone-600 hover:text-stone-900 font-medium text-sm flex items-center"
          >
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map(article => (
            <ArticleCard key={article.id} article={article} onClick={onArticleClick} />
          ))}
        </div>
      </section>

      {/* Call to Action: Research Assistant */}
      <section className="bg-stone-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-block bg-white text-[10px] tracking-[0.2em] uppercase font-bold text-stone-900 px-4 py-1 mb-2 border border-stone-200">
            Advanced Tooling
          </div>
          <h2 className="text-4xl font-bold serif-title text-stone-900">Research & Analysis</h2>
          <p className="text-stone-600 leading-relaxed max-w-2xl mx-auto">
            Utilize our AI-powered research assistant to perform stylistic analysis, summarize complex linguistic texts, or explore literary motifs across multiple works.
          </p>
          <button 
            onClick={() => onNavigate('ai')}
            className="bg-stone-900 text-white px-10 py-4 font-medium hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl"
          >
            Launch Research Assistant
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
