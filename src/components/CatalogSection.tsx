import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
  buildProductWhatsAppUrl,
} from '../data/catalog';
import { EssentialsVisual, PreWorkoutVisual, WhatsAppIcon } from './Icons';

function ProductCard({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);

  const renderFallbackArt = () => {
    if (product.visualType === 'essentials') return <EssentialsVisual />;
    return <PreWorkoutVisual />;
  };

  return (
    <article className="group flex flex-col h-full bg-[#181818] border border-[#2A2A2A] hover:border-[#404040] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      {/* Studio Media Area (Uniform 4:3 Ratio) */}
      <div className="relative aspect-[4/3] w-full bg-[#121212] overflow-hidden border-b border-[#242424]">
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={`${product.name} supplement`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
            {renderFallbackArt()}
          </div>
        )}

        {/* Sharp Studio Weight / Size Label */}
        <span className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-[#0B0B0B]/92 text-[#FFD700] border border-[#FFD700]/35 text-[9px] sm:text-xs font-semibold tracking-wider uppercase">
          {product.weight}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-3 sm:p-6 flex flex-col flex-1">
        {/* Quiet Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-xs text-[#A3A3A3] tracking-wide uppercase mb-1.5 sm:mb-2">
          <span>{product.category}</span>
          {product.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span className={product.isCombo ? 'text-[#FFD700]' : 'text-[#D4D4D4]'}>
                {product.tag}
              </span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display text-sm sm:text-2xl font-semibold text-[#FFFFFF] leading-tight sm:leading-snug tracking-wide">
          {product.name}
        </h3>

        {/* Price in INR */}
        <div className="mt-1.5 sm:mt-2.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="font-display text-base sm:text-3xl font-bold text-[#FFD700] tabular-nums tracking-tight">
            ₹{product.priceDisplay}
          </span>
          <span className="text-[10px] sm:text-xs text-[#A3A3A3]">Incl. GST Bill</span>
        </div>

        {/* Benefit Bullet Points */}
        <ul className="mt-2.5 sm:mt-4 space-y-1 sm:space-y-2 text-[11px] sm:text-sm text-[#D4D4D4] mb-3.5 sm:mb-6 flex-1">
          {product.highlights.map((point) => (
            <li key={point} className="flex items-start gap-1.5 sm:gap-2.5 leading-snug">
              <Check
                className="w-3 h-3 sm:w-4 sm:h-4 text-[#FFD700] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Primary WhatsApp Order Button */}
        <a
          href={buildProductWhatsAppUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2 sm:px-5 sm:py-3 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-[11px] sm:text-base font-semibold uppercase tracking-wider rounded transition-colors text-center leading-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
          <span>Order on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const comboProducts = PRODUCTS.filter((p) => p.isCombo);

  return (
    <section id="supplements" className="py-16 sm:py-24 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#242424]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD700] mb-2">
              Genuine Stock · Fast Dispatch
            </p>
            <h2
              className="font-display font-bold uppercase text-[#FFFFFF] tracking-tight leading-none"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)' }}
            >
              Featured Supplements &amp; Combos
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A3A3A3]">
              Tap Order on WhatsApp on any product to send a pre-filled order
              message directly to our team.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter supplements by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                    isActive
                      ? 'bg-[#FFD700] text-[#0B0B0B] font-semibold'
                      : 'bg-[#181818] text-[#D4D4D4] border border-[#2A2A2A] hover:border-[#4A4A4A] hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Combo Value Highlight Strip (#combos anchor) */}
        <div
          id="combos"
          className="mt-20 pt-14 border-t border-[#242424] scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFD700] mb-2">
                Maximum Value Packs
              </p>
              <h2
                className="font-display font-bold uppercase text-[#FFFFFF] tracking-tight leading-none"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)' }}
              >
                Popular Combo Offers
              </h2>
            </div>
            <p className="text-sm text-[#A3A3A3] max-w-md">
              Paired stacks built for serious bulking and endurance at lower
              bundle pricing with GST bill included.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {comboProducts.map((combo) => (
              <div
                key={combo.id}
                className="bg-[#181818] border border-[#2A2A2A] hover:border-[#FFD700]/45 rounded-lg p-3 sm:p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-6 transition-colors h-full"
              >
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-[#FFD700]">
                    Combo · {combo.weight}
                  </p>
                  <h3 className="mt-1 sm:mt-1.5 font-display text-sm sm:text-2xl font-bold text-[#FFFFFF] leading-tight">
                    {combo.name}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-[#D4D4D4] leading-snug sm:leading-relaxed">
                    {combo.highlights.join(' · ')}
                  </p>
                </div>

                <div className="mt-auto lg:mt-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-2 sm:gap-3 shrink-0 border-t lg:border-t-0 pt-2.5 sm:pt-4 lg:pt-0 border-[#262626] w-full lg:w-auto">
                  <span className="font-display text-base sm:text-3xl font-bold text-[#FFD700] tabular-nums">
                    ₹{combo.priceDisplay}
                  </span>
                  <a
                    href={buildProductWhatsAppUrl(combo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2 sm:px-4 sm:py-2.5 bg-[#E63946] hover:bg-[#C92A37] text-[#FFFFFF] font-display text-[11px] sm:text-sm font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
                  >
                    <span>Book Combo</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
