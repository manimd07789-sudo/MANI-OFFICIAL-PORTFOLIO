import React, { useState } from 'react';
import {
  Check,
  Palette,
  RotateCcw,
  Save,
  Sliders,
  Sparkles,
  Sun,
  Moon,
  Zap,
  X,
} from 'lucide-react';
import {
  DEFAULT_THEME_SETTINGS,
  LightingEffect,
  ProfileLightMode,
  ThemeMode,
  ThemeSettings,
} from '../data/portfolioData';

interface ThemeStudioProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ThemeSettings;
  onUpdate: (patch: Partial<ThemeSettings>) => void;
  onReset: () => void;
  onSaveExplicit: () => void;
}

const THEME_PRESETS: Array<{
  id: ThemeMode;
  label: string;
  subtitle: string;
  previewBg: string;
  previewAccent: string;
}> = [
  {
    id: 'gold',
    label: 'Gold Premium',
    subtitle: 'Obsidian & 24K Gold',
    previewBg: '#050507',
    previewAccent: '#D4AF37',
  },
  {
    id: 'dark',
    label: 'Dark Mode',
    subtitle: 'Stealth Carbon & Champagne',
    previewBg: '#080A0F',
    previewAccent: '#E2C275',
  },
  {
    id: 'light',
    label: 'Light Mode',
    subtitle: 'Imperial Alabaster & Bronze',
    previewBg: '#F7F3E8',
    previewAccent: '#A6780E',
  },
  {
    id: 'cyber',
    label: 'Cyber Neon',
    subtitle: 'Electric Cyan & Magenta',
    previewBg: '#040713',
    previewAccent: '#00F0FF',
  },
  {
    id: 'rgb',
    label: 'RGB Mode',
    subtitle: 'Live Spectrum Cycling',
    previewBg: '#05050A',
    previewAccent: 'conic-gradient(#ff0055,#ffbe0b,#00f5d4,#00bbf9,#8338ec,#ff0055)',
  },
  {
    id: 'custom',
    label: 'Custom Color',
    subtitle: 'Your Bespoke Palette',
    previewBg: '#090910',
    previewAccent: '#FF5E7E',
  },
];

const LUXURY_SWATCHES = [
  { name: '24K Gold', hex: '#D4AF37' },
  { name: 'Emerald Neon', hex: '#10B981' },
  { name: 'Cyber Cyan', hex: '#00F0FF' },
  { name: 'Royal Violet', hex: '#A855F7' },
  { name: 'Crimson Ruby', hex: '#F43F5E' },
  { name: 'Solar Amber', hex: '#F59E0B' },
  { name: 'Electric Blue', hex: '#3B82F6' },
  { name: 'Rose Champagne', hex: '#F472B6' },
];

const BG_SWATCHES = [
  { name: 'Pure Void', hex: '#050507' },
  { name: 'Midnight Navy', hex: '#050B18' },
  { name: 'Deep Emerald', hex: '#04110C' },
  { name: 'Velvet Plum', hex: '#110617' },
  { name: 'Warm Ivory', hex: '#F7F3E8' },
];

const LIGHTING_OPTIONS: Array<{
  id: LightingEffect;
  label: string;
  desc: string;
}> = [
  { id: 'wash', label: 'Ambient Wash', desc: 'Soft radial luxury spotlights' },
  { id: 'grid', label: 'Cyber Grid', desc: 'Futuristic architectural matrix' },
  { id: 'rgb', label: 'RGB Aura', desc: 'Tri-spectrum atmospheric glow' },
  { id: 'clean', label: 'Minimal Clean', desc: 'Pure high-contrast surface' },
];

const PROFILE_RING_MODES: Array<{
  id: ProfileLightMode;
  label: string;
}> = [
  { id: 'gold', label: 'Royal Gold' },
  { id: 'rgb', label: 'RGB Prism' },
  { id: 'cyber', label: 'Cyber Pulse' },
  { id: 'glitch', label: 'Glitch Overdrive' },
  { id: 'stealth', label: 'Stealth Halo' },
];

export const ThemeStudio: React.FC<ThemeStudioProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdate,
  onReset,
  onSaveExplicit,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSaveClick = () => {
    onSaveExplicit();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[105] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Theme Customization Studio"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Studio Drawer */}
      <aside
        className="relative z-10 w-full max-w-md h-full overflow-y-auto p-6 sm:p-7 flex flex-col gap-6 border-l"
        style={{
          background: 'var(--bg-panel-strong)',
          borderColor: 'var(--border-strong)',
          boxShadow: '-16px 0 50px rgba(0,0,0,0.75)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center border"
              style={{
                borderColor: 'var(--border-strong)',
                background: 'rgba(var(--accent-rgb), 0.12)',
                color: 'var(--accent)',
              }}
            >
              <Palette className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-heading-cyber text-base font-bold tracking-wide">
                LUXURY THEME STUDIO
              </h2>
              <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                REAL-TIME SHADER & COLOR ENGINE
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Theme Studio"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Six Core Theme Modes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
              1. Select Theme Mode
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--accent)] uppercase">
              {settings.mode}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {THEME_PRESETS.map((preset) => {
              const active = settings.mode === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onUpdate({ mode: preset.id })}
                  className={`text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
                    active ? 'ring-1 ring-[var(--accent)]' : ''
                  }`}
                  style={{
                    background: active
                      ? 'rgba(var(--accent-rgb), 0.14)'
                      : 'var(--bg-elevated)',
                    borderColor: active
                      ? 'var(--accent)'
                      : 'var(--border-subtle)',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-full shrink-0 border border-white/25 flex items-center justify-center relative overflow-hidden"
                    style={{ background: preset.previewBg }}
                  >
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{
                        background:
                          preset.id === 'custom'
                            ? settings.customAccent
                            : preset.previewAccent,
                      }}
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate flex items-center gap-1">
                      {preset.label}
                      {active && (
                        <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                      )}
                    </div>
                    <div className="text-[10px] text-[var(--ink-muted)] truncate">
                      {preset.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Professional Custom Color Picker (Accent + Background) */}
        <div
          className="p-4 rounded-2xl border space-y-4"
          style={{
            background: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)] flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[var(--accent)]" />
              2. Custom Color Picker
            </span>
            {settings.mode !== 'custom' && (
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                Auto-activates Custom Mode
              </span>
            )}
          </div>

          {/* Custom Accent Input */}
          <div>
            <label
              htmlFor="custom-accent-picker"
              className="block text-xs font-medium mb-2 text-[var(--ink-secondary)]"
            >
              Custom Accent Color
            </label>
            <div className="flex items-center gap-3">
              <input
                id="custom-accent-picker"
                type="color"
                value={settings.customAccent}
                onChange={(e) =>
                  onUpdate({ mode: 'custom', customAccent: e.target.value })
                }
                className="w-12 h-10 rounded-lg cursor-pointer bg-transparent border border-[var(--border-strong)] p-0.5"
              />
              <input
                type="text"
                aria-label="Custom Accent Hex Code"
                value={settings.customAccent}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                    onUpdate({ mode: 'custom', customAccent: val });
                  }
                }}
                className="flex-1 px-3 py-2 rounded-lg font-mono-tech text-xs uppercase border bg-transparent"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>

            {/* Quick Luxury Accent Swatches */}
            <div className="flex flex-wrap gap-2 mt-3">
              {LUXURY_SWATCHES.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  title={sw.name}
                  aria-label={`Select ${sw.name}`}
                  onClick={() =>
                    onUpdate({ mode: 'custom', customAccent: sw.hex })
                  }
                  className="w-6 h-6 rounded-full border border-white/30 transition-transform hover:scale-110"
                  style={{
                    backgroundColor: sw.hex,
                    boxShadow:
                      settings.mode === 'custom' &&
                      settings.customAccent.toLowerCase() ===
                        sw.hex.toLowerCase()
                        ? `0 0 12px ${sw.hex}`
                        : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Custom Background Theme Picker */}
          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <label
              htmlFor="custom-bg-picker"
              className="block text-xs font-medium mb-2 text-[var(--ink-secondary)]"
            >
              Custom Background Surface
            </label>
            <div className="flex items-center gap-3">
              <input
                id="custom-bg-picker"
                type="color"
                value={settings.customBg}
                onChange={(e) =>
                  onUpdate({ mode: 'custom', customBg: e.target.value })
                }
                className="w-12 h-10 rounded-lg cursor-pointer bg-transparent border border-[var(--border-strong)] p-0.5"
              />
              <div className="flex flex-wrap gap-1.5 flex-1">
                {BG_SWATCHES.map((bg) => (
                  <button
                    key={bg.hex}
                    type="button"
                    onClick={() =>
                      onUpdate({ mode: 'custom', customBg: bg.hex })
                    }
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono-tech border transition-all"
                    style={{
                      backgroundColor: bg.hex,
                      color: bg.hex === '#F7F3E8' ? '#18130A' : '#F8FAFC',
                      borderColor:
                        settings.mode === 'custom' &&
                        settings.customBg.toLowerCase() === bg.hex.toLowerCase()
                          ? 'var(--accent)'
                          : 'rgba(255,255,255,0.18)',
                    }}
                  >
                    {bg.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Glow Intensity Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="glow-intensity-range"
              className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)] flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              3. Glow Intensity
            </label>
            <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
              {Math.round(settings.glowIntensity * 100)}%
            </span>
          </div>
          <input
            id="glow-intensity-range"
            type="range"
            min="0.2"
            max="1.5"
            step="0.05"
            value={settings.glowIntensity}
            onChange={(e) =>
              onUpdate({ glowIntensity: parseFloat(e.target.value) })
            }
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
          <div className="flex justify-between font-mono-tech text-[10px] text-[var(--ink-muted)] mt-1">
            <span>Subtle (20%)</span>
            <span>Balanced (100%)</span>
            <span>Overdrive (150%)</span>
          </div>
        </div>

        {/* 4. Scene Lighting Effects */}
        <div>
          <span className="block font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)] mb-2.5">
            4. Background Lighting Effect
          </span>
          <div className="grid grid-cols-2 gap-2">
            {LIGHTING_OPTIONS.map((opt) => {
              const active = settings.lightingEffect === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdate({ lightingEffect: opt.id })}
                  className="p-2.5 rounded-xl border text-left transition-all"
                  style={{
                    background: active
                      ? 'rgba(var(--accent-rgb), 0.14)'
                      : 'var(--bg-elevated)',
                    borderColor: active
                      ? 'var(--accent)'
                      : 'var(--border-subtle)',
                  }}
                >
                  <div className="text-xs font-semibold flex items-center justify-between">
                    {opt.label}
                    {active && (
                      <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                    )}
                  </div>
                  <div className="text-[10px] text-[var(--ink-muted)] mt-0.5">
                    {opt.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Profile Frame Ring Mode */}
        <div>
          <span className="block font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-secondary)] mb-2.5">
            5. Profile Ring Lighting Mode
          </span>
          <div className="flex flex-wrap gap-2">
            {PROFILE_RING_MODES.map((pm) => {
              const active = settings.profileLightMode === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => onUpdate({ profileLightMode: pm.id })}
                  className="px-3 py-1.5 rounded-full text-xs font-mono-tech border transition-all"
                  style={{
                    background: active
                      ? 'rgba(var(--accent-rgb), 0.18)'
                      : 'var(--bg-elevated)',
                    borderColor: active
                      ? 'var(--accent)'
                      : 'var(--border-subtle)',
                    color: active
                      ? 'var(--accent-bright)'
                      : 'var(--ink-secondary)',
                  }}
                >
                  {pm.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Animations Enable / Disable & Quick Dark/Light */}
        <div className="flex flex-col gap-2.5">
          <div
            className="flex items-center justify-between p-3.5 rounded-xl border"
            style={{
              background: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-[var(--accent)]" />
              <div>
                <div className="text-xs font-semibold">Motion & Animations</div>
                <div className="text-[10px] text-[var(--ink-muted)]">
                  Particles, rotating rings, glitch & cursor
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.animationsEnabled}
              onClick={() =>
                onUpdate({ animationsEnabled: !settings.animationsEnabled })
              }
              className="px-3.5 py-1.5 rounded-full font-mono-tech text-xs font-semibold transition-all"
              style={{
                background: settings.animationsEnabled
                  ? 'var(--accent)'
                  : 'rgba(148,163,184,0.2)',
                color: settings.animationsEnabled
                  ? '#050507'
                  : 'var(--ink-secondary)',
              }}
            >
              {settings.animationsEnabled ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdate({ mode: 'dark' })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-medium transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Moon className="w-3.5 h-3.5" /> Quick Dark
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ mode: 'light' })}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-medium transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Sun className="w-3.5 h-3.5" /> Quick Light
            </button>
          </div>
        </div>

        {/* Save & Reset Footer */}
        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleSaveClick}
            className="btn-luxury-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-mono-tech"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" /> Saved to Browser Storage!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save Preferred Theme
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onReset();
              setSavedNotice(false);
            }}
            disabled={
              JSON.stringify(settings) ===
              JSON.stringify(DEFAULT_THEME_SETTINGS)
            }
            className="w-full py-2.5 rounded-xl border text-xs font-mono-tech flex items-center justify-center gap-2 transition-opacity disabled:opacity-40 hover:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to Gold Premium Default
          </button>
        </div>
      </aside>
    </div>
  );
};
