'use client';

import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { cn } from '@/lib/utils';
import { fadeUpTransition, scaleIn } from '@/lib/motion';
import type { SectionId } from '@/components/section-loader/section-loader-types';
import { SECTION_META } from './content/portfolio-content';

interface SectionShellProps {
  sectionId: SectionId;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function SectionShell({ sectionId, isOpen, onClose, children }: SectionShellProps) {
  const meta = SECTION_META[sectionId];
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const restoreFocusFrame = React.useRef<number | null>(null);
  const returnFocusTarget = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    if (restoreFocusFrame.current !== null) {
      window.cancelAnimationFrame(restoreFocusFrame.current);
      restoreFocusFrame.current = null;
    }

    const dialog = dialogRef.current;
    if (!dialog?.contains(document.activeElement)) {
      returnFocusTarget.current =
        document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : null;
    }
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
    dialog?.querySelector<HTMLElement>('.sector-exit')?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      const activeElement = document.activeElement;
      if (event.shiftKey && (activeElement === first || !dialog.contains(activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (activeElement === last || !dialog.contains(activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      restoreFocusFrame.current = window.requestAnimationFrame(() => {
        restoreFocusFrame.current = null;
        const target = returnFocusTarget.current;
        returnFocusTarget.current = null;
        if (target?.isConnected && !dialog?.contains(target)) {
          target.focus();
          return;
        }
        document.querySelector<HTMLElement>('[aria-label="Mission control"] button')?.focus();
      });
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className={cn('sector-overlay', 'sector-overlay--open')}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`section-title-${sectionId}`}
          tabIndex={-1}
          ref={dialogRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={fadeUpTransition(0)}
        >
          <motion.div
            className="sector-viewport"
            data-sector={sectionId}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={fadeUpTransition(0.05)}
          >
            <header className="sector-header">
              <div className="sector-header__meta">
                <p className="sector-header__eyebrow">{meta.eyebrow}</p>
                <h2 id={`section-title-${sectionId}`} className="sector-header__title">
                  {meta.title}
                </h2>
                <p className="sector-header__subtitle">{meta.subtitle}</p>
              </div>
              <button type="button" className="sector-exit" onClick={onClose} aria-label="Close section">
                Close
              </button>
            </header>

            <div className="sector-body normal-root">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

