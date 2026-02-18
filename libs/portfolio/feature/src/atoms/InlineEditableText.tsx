'use client';

import { createElement, useEffect, useMemo, useRef, useState } from 'react';

type InlineEditableTextProps = {
  value: string;
  as?: 'span' | 'p' | 'h2' | 'h3';
  className?: string;
  editorClassName?: string;
  enabled?: boolean;
  multiline?: boolean;
  allowEmpty?: boolean;
  emptyPlaceholder?: string;
  onCommit?: (value: string) => void;
};

export function InlineEditableText({
  value,
  as = 'span',
  className,
  editorClassName,
  enabled = false,
  multiline = false,
  allowEmpty = false,
  emptyPlaceholder,
  onCommit,
}: InlineEditableTextProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!editing) {
      setDraft(value);
    }
  }, [editing, value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const clickableClassName = useMemo(() => {
    if (!enabled) {
      return className;
    }

    const adminHint =
      'cursor-text rounded-sm transition hover:bg-cyan-100/70 hover:outline hover:outline-1 hover:outline-cyan-400 dark:hover:bg-cyan-900/35';
    return [className, adminHint].filter(Boolean).join(' ');
  }, [className, enabled]);

  const displayValue = value || emptyPlaceholder || value;

  if (!enabled || !onCommit) {
    return createElement(as, { className }, displayValue);
  }

  const commit = () => {
    const nextValue = draft.trim();
    if (!allowEmpty && !nextValue) {
      setDraft(value);
      setEditing(false);
      return;
    }

    if (nextValue !== value) {
      onCommit(nextValue);
    }
    setEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  if (!editing) {
    return createElement(
      as,
      {
        className: clickableClassName,
        onClick: () => setEditing(true),
        title: 'Cliquer pour modifier',
      },
      displayValue
    );
  }

  if (multiline) {
    return (
      <textarea
        ref={(node) => {
          inputRef.current = node;
        }}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            cancel();
          }

          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            commit();
          }
        }}
        className={
          editorClassName ??
          'w-full rounded border border-cyan-400 bg-white px-2 py-1 text-inherit outline-none dark:bg-slate-900'
        }
      />
    );
  }

  return (
    <input
      ref={(node) => {
        inputRef.current = node;
      }}
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          cancel();
          return;
        }

        if (event.key === 'Enter') {
          event.preventDefault();
          commit();
        }
      }}
      className={
        editorClassName ??
        'w-full rounded border border-cyan-400 bg-white px-2 py-1 text-inherit outline-none dark:bg-slate-900'
      }
    />
  );
}
