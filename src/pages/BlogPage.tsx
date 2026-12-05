import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { BlogArticle } from '../types/tourism';
import { EditablePhoto } from '../components/EditablePhoto';

type BlogCategoryFilter = 'All' | BlogArticle['category'];

export function BlogPage() {
  const { activeBlogSlug, openBlogArticle, navigate } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<BlogCategoryFilter>('All');

  const activeArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.slug === activeBlogSlug) ?? null,
    [activeBlogSlug]
  );

  const filteredArticles = useMemo(() => {
    if (categoryFilter === 'All') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === categoryFilter);
  }, [categoryFilter]);

  if (activeArticle) {
    return (
      <div className="pt-20 bg-white">
        <article className="max-w-[900px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={() => navigate('blog')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3D91] hover:text-[#071F42] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Travel Blog Guides
          </button>

          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0B3D91]">
            <span>{activeArticle.category}</span>
            <span aria-hidden="true" className="text-[#071F42]/35">
              ·
            </span>
            <span className="text-[#071F42]/70">{activeArticle.seasonFocus}</span>
            <span aria-hidden="true" className="text-[#071F42]/35">
              ·
            </span>
            <span className="text-[#071F42]/70">{activeArticle.readTime}</span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold text-[#071F42] leading-tight">
            {activeArticle.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#071F42]/75 leading-relaxed">
            {activeArticle.excerpt}
          </p>

          <EditablePhoto
            slotId={activeArticle.photoSlotId}
            slotLabel={activeArticle.title}
            defaultSrc={activeArticle.defaultImage}
            alt={activeArticle.imageAlt}
            className="mt-8 aspect-[16/9] w-full rounded-xl border border-[#071F42]/10"
            priority
          />

          <div className="mt-10 space-y-8">
            {activeArticle.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-[#071F42]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base text-[#071F42]/80 leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#071F42]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#071F42]">
                Ready to weave this region into your route?
              </h3>
              <p className="text-sm text-[#071F42]/70 mt-1">
                Build a custom itinerary around your exact travel month.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('trip-planner')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FF9F1C] text-[#071F42] rounded-md hover:bg-[#f09210] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Trip Planner
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-white">
      {/* Header */}
      <section className="bg-[#071F42] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-[#EAF6FF]/85">Sri Lanka Field Notes</p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-tight">
            Travel Blog &amp; Route Guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Practical, seasonal guidance on Sri Lanka’s dual monsoons, scenic railway planning,
            responsible national park visits, and unhurried regional exploration.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#071F42]/10 bg-[#EAF6FF]/45">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center gap-2">
          {(
            ['All', 'Planning Guide', 'Scenic Routes', 'Wildlife & Nature', 'Cultural Notes'] as BlogCategoryFilter[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#071F42] text-white'
                  : 'bg-white text-[#071F42]/80 border border-[#071F42]/12 hover:border-[#0B3D91]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group border border-[#071F42]/10 rounded-lg overflow-hidden bg-white flex flex-col"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => openBlogArticle(article.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBlogArticle(article.slug);
                  }
                }}
                className="cursor-pointer"
              >
                <EditablePhoto
                  slotId={article.photoSlotId}
                  slotLabel={article.title}
                  defaultSrc={article.defaultImage}
                  alt={article.imageAlt}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0B3D91]">
                  <span>{article.category}</span>
                  <span aria-hidden="true" className="text-[#071F42]/35">
                    ·
                  </span>
                  <span className="text-[#071F42]/70">{article.seasonFocus}</span>
                  <span aria-hidden="true" className="text-[#071F42]/35">
                    ·
                  </span>
                  <span className="text-[#071F42]/70">{article.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#071F42] leading-snug">
                  <button
                    type="button"
                    onClick={() => openBlogArticle(article.slug)}
                    className="text-left hover:text-[#0B3D91] transition-colors cursor-pointer"
                  >
                    {article.title}
                  </button>
                </h2>

                <p className="mt-2.5 text-sm text-[#071F42]/75 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <div className="mt-5 pt-4 border-t border-[#071F42]/10">
                  <button
                    type="button"
                    onClick={() => openBlogArticle(article.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3D91] hover:text-[#071F42] cursor-pointer"
                  >
                    Read Full Guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
