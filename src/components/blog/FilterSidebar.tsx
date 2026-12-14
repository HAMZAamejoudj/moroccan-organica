'use client';

import React, { useState, useEffect } from 'react';
import { Filter, X, ChevronDown, Check, Search, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BlogCategory } from '@/types/blog';
import { PriceRangeSlider } from './PriceRangeSlider';

export interface FilterSidebarProps {
  categories: BlogCategory[];
  selectedCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
  onClearFilters: () => void;
  isMobile?: boolean;
  onClose?: () => void;
  // New props for search and price
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  minPrice?: number;
  maxPrice?: number;
  maxPriceLimit?: number;
  onPriceChange?: (min: number, max: number) => void;
  variant?: 'default' | 'botanical';
  translations: {
    title: string;
    category: string;
    allCategories: string;
    clearFilters: string;
    search?: string;
    price?: string;
    minPrice?: string;
    maxPrice?: string;
    from?: string;
    to?: string;
    go?: string;
  };
}

export function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  onClearFilters,
  isMobile = false,
  onClose,
  searchValue = '',
  onSearchChange,
  minPrice,
  maxPrice,
  maxPriceLimit,
  onPriceChange,
  variant = 'default',
  translations,
}: FilterSidebarProps) {
  const isBotanical = variant === 'botanical';
  const effectiveMaxLimit = Math.max(1, maxPriceLimit ?? maxPrice ?? 1000);
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [localMinPrice, setLocalMinPrice] = useState(minPrice ?? 0);
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice ?? effectiveMaxLimit);
  const [localSearch, setLocalSearch] = useState(searchValue);

  useEffect(() => {
    setLocalSearch(searchValue);
  }, [searchValue]);

  useEffect(() => {
    if (minPrice !== undefined) setLocalMinPrice(minPrice);
    if (maxPrice !== undefined) setLocalMaxPrice(maxPrice);
  }, [minPrice, maxPrice]);

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    onSearchChange?.(value);
  };

  const handlePriceChange = () => {
    const safeMin = Math.max(0, Math.min(localMinPrice, effectiveMaxLimit));
    const safeMax = Math.max(safeMin, Math.min(localMaxPrice, effectiveMaxLimit));
    setLocalMinPrice(safeMin);
    setLocalMaxPrice(safeMax);
    onPriceChange?.(safeMin, safeMax);
  };

  const isPriceFiltered = (minPrice ?? 0) > 0 || (maxPrice !== undefined && maxPrice < effectiveMaxLimit);
  const isPriceDirty = localMinPrice !== (minPrice ?? 0) || localMaxPrice !== (maxPrice ?? effectiveMaxLimit);
  const hasActiveFilters = Boolean(selectedCategory || localSearch || isPriceFiltered);

  return (
    <aside
      className={cn(
        'rounded-2xl overflow-hidden max-w-sm',
        isBotanical
          ? 'bg-[#FFFEF7] border border-[#DCE4CE] shadow-[0_8px_24px_-8px_rgba(21,59,36,0.08)]'
          : 'bg-white border border-slate-100 shadow-md',
        isMobile ? 'w-full' : 'sticky top-24'
      )}
    >
      {/* Header */}
      <div
        className={cn(
          'flex items-center justify-between px-4 py-3 border-b',
          isBotanical ? 'bg-[#F7F9EF] border-[#E5ECD8]' : 'bg-slate-50 border-slate-100'
        )}
      >
        <div className="flex items-center gap-2">
          <Filter className={cn('h-4 w-4', isBotanical ? 'text-[#2E6A41]' : 'text-primary')} />
          <h3 className={cn('font-playfair font-bold', isBotanical ? 'text-[#153B24]' : 'text-slate-900')}>
            {translations.title}
          </h3>
        </div>
        {isMobile && onClose && (
          <button
            onClick={onClose}
            className={cn(
              'p-1 rounded-full transition-colors',
              isBotanical ? 'hover:bg-[#E4EED3]' : 'hover:bg-slate-200'
            )}
          >
            <X className={cn('h-5 w-5', isBotanical ? 'text-[#425B47]' : 'text-slate-500')} />
          </button>
        )}
      </div>

      {/* Search */}
      {onSearchChange && (
        <div className={cn('p-4 border-b', isBotanical ? 'border-[#E5ECD8]' : 'border-slate-100')}>
          <div className="relative">
            <Search
              className={cn(
                'absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4',
                isBotanical ? 'text-[#6D8371]' : 'text-slate-400'
              )}
            />
            <Input
              type="text"
              placeholder={translations.search || "Search products..."}
              value={localSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              className={cn(
                'pl-10 h-10 rounded-lg',
                isBotanical
                  ? 'bg-[#F4F6EA] border-[#DCE4CE] text-[#153B24] placeholder:text-[#6D8371] focus:ring-[#739653]/25 focus:border-[#739653]'
                  : 'border-slate-200 focus:ring-primary focus:border-primary'
              )}
            />
          </div>
        </div>
      )}

      {/* Categories */}
      <div className={cn('p-4 border-b', isBotanical ? 'border-[#E5ECD8]' : 'border-slate-100')}>
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className={cn(
            'flex w-full items-center justify-between text-sm font-bold mb-3',
            isBotanical ? 'text-[#153B24]' : 'text-slate-900'
          )}
        >
          {translations.category}
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-300',
              isBotanical ? 'text-[#5A745E]' : 'text-slate-400',
              isCategoryOpen && 'rotate-180'
            )}
          />
        </button>

        {isCategoryOpen && (
          <div
            className={cn(
              'space-y-1.5 rounded-xl border p-2.5',
              isBotanical ? 'border-[#E5ECD8] bg-[#FBFDF6]' : 'border-slate-200 bg-white'
            )}
          >
            <button
              onClick={() => onCategoryChange(null)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all border border-transparent text-left',
                !selectedCategory
                  ? isBotanical
                    ? 'bg-[#E4EED3] text-[#153B24] font-semibold border-[#A5C47E]/60'
                    : 'bg-primary/10 text-primary font-semibold border-primary/30'
                  : isBotanical
                    ? 'text-[#314E39] hover:bg-[#F1F6E6]'
                    : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <span
                className={cn(
                  'h-4 w-4 rounded border flex items-center justify-center shrink-0',
                  !selectedCategory
                    ? isBotanical
                      ? 'border-[#2E6A41] bg-[#2E6A41]'
                      : 'border-primary bg-white'
                    : isBotanical
                      ? 'border-[#B9C9AE] bg-white'
                      : 'border-slate-300 bg-white'
                )}
              >
                {!selectedCategory && (
                  <Check className={cn('h-3 w-3', isBotanical ? 'text-white' : 'text-primary')} />
                )}
              </span>
              <span className="font-semibold">{translations.allCategories}</span>
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all border border-transparent text-left',
                  selectedCategory === category.id
                    ? isBotanical
                      ? 'bg-[#E4EED3] text-[#153B24] font-semibold border-[#A5C47E]/60'
                      : 'bg-primary/10 text-primary font-semibold border-primary/30'
                    : isBotanical
                      ? 'text-[#314E39] hover:bg-[#F1F6E6]'
                      : 'text-slate-700 hover:bg-slate-50'
                )}
              >
                <span
                  className={cn(
                    'h-4 w-4 rounded border flex items-center justify-center shrink-0',
                    selectedCategory === category.id
                      ? isBotanical
                        ? 'border-[#2E6A41] bg-[#2E6A41]'
                        : 'border-primary bg-white'
                      : isBotanical
                        ? 'border-[#B9C9AE] bg-white'
                        : 'border-slate-300 bg-white'
                  )}
                >
                  {selectedCategory === category.id && (
                    <Check className={cn('h-3 w-3', isBotanical ? 'text-white' : 'text-primary')} />
                  )}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: category.color || 'var(--primary)' }}
                />
                <span className="text-sm leading-snug">{category.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      {onPriceChange && (
        <div className={cn('p-4 border-b', isBotanical ? 'border-[#E5ECD8]' : 'border-slate-100')}>
          <button
            onClick={() => setIsPriceOpen(!isPriceOpen)}
            className={cn(
              'flex w-full items-center justify-between text-sm font-bold mb-3',
              isBotanical ? 'text-[#153B24]' : 'text-slate-900'
            )}
          >
            <div className="flex items-center gap-2">
              <DollarSign className={cn('h-4 w-4', isBotanical ? 'text-[#2E6A41]' : 'text-primary')} />
              {translations.price || "Price"}
            </div>
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-300',
                isBotanical ? 'text-[#5A745E]' : 'text-slate-400',
                isPriceOpen && 'rotate-180'
              )}
            />
          </button>

          {isPriceOpen && (
            <div
              className={cn(
                'space-y-4 rounded-xl border p-4',
                isBotanical ? 'border-[#E5ECD8] bg-[#F7F9EF]/75' : 'border-slate-200/90 bg-slate-50/40'
              )}
            >
              {/* Min / Max Numeric Inputs */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div className="space-y-1">
                  <label
                    className={cn(
                      'block text-[11px] font-semibold uppercase tracking-wider',
                      isBotanical ? 'text-[#5A745E]' : 'text-slate-400'
                    )}
                  >
                    {translations.from || "From"}
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className={cn(
                        'absolute left-2.5 text-xs font-semibold pointer-events-none',
                        isBotanical ? 'text-[#5A745E]' : 'text-slate-400'
                      )}
                    >
                      $
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={localMaxPrice}
                      value={localMinPrice}
                      onChange={(e) => {
                        const val = Math.max(0, Math.min(Number(e.target.value) || 0, localMaxPrice));
                        setLocalMinPrice(val);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handlePriceChange();
                      }}
                      className={cn(
                        'w-full h-9 pl-6 pr-2 rounded-lg border bg-white text-sm font-semibold tabular-nums focus:outline-none transition-all',
                        isBotanical
                          ? 'border-[#DCE4CE] text-[#153B24] focus:border-[#739653] focus:ring-2 focus:ring-[#739653]/15'
                          : 'border-slate-200 text-slate-800 focus:border-primary focus:ring-2 focus:ring-primary/15'
                      )}
                    />
                  </div>
                </div>

                <span className={cn('pb-2 font-medium select-none', isBotanical ? 'text-[#95AA8F]' : 'text-slate-300')}>—</span>

                <div className="space-y-1">
                  <label
                    className={cn(
                      'block text-[11px] font-semibold uppercase tracking-wider',
                      isBotanical ? 'text-[#5A745E]' : 'text-slate-400'
                    )}
                  >
                    {translations.to || "To"}
                  </label>
                  <div className="relative flex items-center">
                    <span
                      className={cn(
                        'absolute left-2.5 text-xs font-semibold pointer-events-none',
                        isBotanical ? 'text-[#5A745E]' : 'text-slate-400'
                      )}
                    >
                      $
                    </span>
                    <input
                      type="number"
                      min={localMinPrice}
                      max={effectiveMaxLimit}
                      value={localMaxPrice}
                      onChange={(e) => {
                        const raw = Number(e.target.value);
                        const val = Number.isNaN(raw) ? effectiveMaxLimit : Math.max(0, Math.min(raw, effectiveMaxLimit));
                        setLocalMaxPrice(val);
                      }}
                      onBlur={() => {
                        if (localMaxPrice < localMinPrice) setLocalMaxPrice(localMinPrice);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handlePriceChange();
                      }}
                      className={cn(
                        'w-full h-9 pl-6 pr-2 rounded-lg border bg-white text-sm font-semibold tabular-nums focus:outline-none transition-all',
                        isBotanical
                          ? 'border-[#DCE4CE] text-[#153B24] focus:border-[#739653] focus:ring-2 focus:ring-[#739653]/15'
                          : 'border-slate-200 text-slate-800 focus:border-primary focus:ring-2 focus:ring-primary/15'
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Dual-Handle Range Slider */}
              <PriceRangeSlider
                min={0}
                max={effectiveMaxLimit}
                minValue={localMinPrice}
                maxValue={localMaxPrice}
                onMinChange={(value) => setLocalMinPrice(value)}
                onMaxChange={(value) => setLocalMaxPrice(value)}
              />

              {/* Apply Button */}
              <Button
                onClick={handlePriceChange}
                className={cn(
                  'w-full h-9 rounded-lg text-sm font-semibold transition-all duration-200',
                  isBotanical
                    ? 'bg-gradient-to-r from-[#E6B84C] to-[#D4A032] text-[#153B24] hover:brightness-105 shadow-sm'
                    : isPriceDirty
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-sm'
                      : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                )}
              >
                {translations.go || "Apply"}
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="px-4 pb-5 pt-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onClearFilters();
              if (onSearchChange) {
                handleSearchChange('');
              }
              if (onPriceChange) {
                setLocalMinPrice(0);
                setLocalMaxPrice(effectiveMaxLimit);
                onPriceChange(0, effectiveMaxLimit);
              }
            }}
            className="w-full text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg text-xs"
          >
            <X className="mr-2 h-3 w-3" />
            {translations.clearFilters}
          </Button>
        </div>
      )}
    </aside>
  );
}
