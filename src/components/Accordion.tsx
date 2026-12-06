import { useId, useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';

export function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3 className="font-sans">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between py-5 text-left text-[12px] font-medium tracking-[0.2em] uppercase"
        >
          {title}
          <Plus className={`h-4 w-4 text-gold-deep transition-transform duration-500 ${open ? 'rotate-45' : ''}`} strokeWidth={1.4} />
        </button>
      </h3>
      {/* grid-rows trick animates height without measuring. */}
      <div id={id} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-luxe)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden" inert={!open}>
          <div className="pb-6 text-[14px] leading-relaxed text-stone">{children}</div>
        </div>
      </div>
    </div>
  );
}
