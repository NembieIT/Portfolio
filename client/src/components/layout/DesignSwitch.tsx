import { useLanguage } from '../../i18n/LanguageContext';
import { useDesign } from '../../ui/DesignContext';

export default function DesignSwitch() {
  const { design, setDesign, resetDesign, isOverridden } = useDesign();
  const { messages } = useLanguage();
  const next = design === 'editorial' ? 'classic' : 'editorial';
  const nextLabel = messages.design[next];
  const label = messages.design.switchTo(nextLabel);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setDesign(next)}
        aria-label={label}
        title={label}
        className="flex min-h-11 items-center gap-2 border border-outline-variant px-3 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface-variant transition-colors duration-300 hover:border-primary hover:text-primary"
      >
        <span className="material-symbols-outlined text-base">palette</span>
        <span className="hidden lg:inline">{nextLabel}</span>
      </button>
      {isOverridden ? (
        <button
          type="button"
          onClick={resetDesign}
          aria-label={messages.design.reset}
          title={messages.design.reset}
          className="flex h-11 w-11 items-center justify-center text-outline transition-colors duration-300 hover:text-primary"
        >
          <span className="material-symbols-outlined text-base">restart_alt</span>
        </button>
      ) : null}
    </div>
  );
}
