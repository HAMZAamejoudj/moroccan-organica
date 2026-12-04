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
  translations,
}: FilterSidebarProps) {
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
        'bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden max-w-sm',
        isMobile ? 'w-full' : 'sticky top-24'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-50 px-4 py-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="font-playfair font-bold text-slate-900">{translations.title}</h3>
        </div>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
            <X className="h-5 w-5 text-slate-500" />
          </button>
        )}
      </div>

      {/* Search */}
      {onSearchChange && (
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder={translations.search || "Search products..."}
              value={localSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10 h-10 rounded-lg border-slate-200 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="p-4 border-b border-slate-100">
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="flex w-full items-center justify-between text-sm font-bold text-slate-900 mb-3"
        >
          {translations.category}
          <ChevronDown
            className={cn(
              'h-4 w-4 text-slate-400 transition-transform duration-300',
              isCategoryOpen && 'rotate-180'
            )}
          />
        </button>

        {isCategoryOpen && (
          <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
            <button
              onClick={() => onCategoryChange(null)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all border border-transparent',
                !selectedCategory
                  ? 'bg-primary/10 text-primary font-semibold border-primary/30'
                  : 'text-slate-700 hover:bg-slate-50'
              )}
            >
              <span className={cn(
                'h-4 w-4 rounded border flex items-center justify-center',
                !selectedCategory ? 'border-primary bg-white' : 'border-slate-300 bg-white'
              )}>
                {!selectedCategory && <Check className="h-3 w-3 text-primary" />}
              </span>
              <span className="font-semibold">{translations.allCategories}</span>
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all border border-transparent',
                  selectedCategory === category.id
                    ? 'bg-primary/10 text-primary font-semibold border-primary/30'
                    : 'text-slate-700 hover:bg-slate-50'
                )}
              >
                <span className={cn(
                  'h-4 w-4 rounded border flex items-center justify-center',
                  selectedCategory === category.id ? 'border-primary bg-white' : 'border-slate-300 bg-white'
                )}>
                  {selectedCategory === category.id && <Check className="h-3 w-3 text-primary" />}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: category.color || 'var(--primary)' }}
                />
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      {onPriceChange && (
        <div className="p-4 border-b border-slate-100">
          <button
            onClick={() => setIsPriceOpen(!isPriceOpen)}
            className="flex w-full items-center justify-between text-sm font-bold text-slate-900 mb-3"
          >
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              {translations.price || "Price"}
            </div>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-slate-400 transition-transform duration-300',
                isPriceOpen && 'rotate-180'
              )}
            />
          </button>

          {isPriceOpen && (
            <div className="space-y-4 rounded-xl border border-slate-200/90 bg-slate-50/40 p-4">
              {/* Min / Max Numeric Inputs */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {translations.from || "From"}
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-2.5 text-xs font-semibold text-slate-400 pointer-events-none">$</span>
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
                      className="w-full h-9 pl-6 pr-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                </div>

                <span className="pb-2 text-slate-300 font-medium select-none">—</span>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {translations.to || "To"}
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-2.5 text-xs font-semibold text-slate-400 pointer-events-none">$</span>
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
                      className="w-full h-9 pl-6 pr-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 tabular-nums focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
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
                  "w-full h-9 rounded-lg text-sm font-semibold transition-all duration-200",
                  isPriceDirty
                    ? "bg-primary text-white hover:bg-primary/90 shadow-sm"
                    : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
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
