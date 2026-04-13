import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import Icon from '../Icon';
import Tooltip from '../Tooltip';
import styles from './MessageInput.module.css';

export type MessageInputHandle = {
  /** Inserts a pill at the current cursor position inside the editor. */
  insertPill: (label: string) => void;
};

type Props = {
  onSend: (text: string) => void;
  leftActions?: ReactNode;
  /** When true, the send button shows a pause icon with not-allowed cursor. */
  generating?: boolean;
};

/**
 * Rich input that uses a contentEditable div so inline pills can coexist
 * with typed text. The parent can call `insertPill` via a ref to inject a
 * styled pill at the cursor position.
 */
const MessageInput = forwardRef<MessageInputHandle, Props>(
  function MessageInput({ onSend, leftActions, generating }, ref) {
    const editorRef = useRef<HTMLDivElement>(null);
    const [canSend, setCanSend] = useState(false);

    /* ---- helpers -------------------------------------------------- */

    const checkCanSend = () => {
      const el = editorRef.current;
      if (!el) return;
      const has =
        (el.textContent?.trim() ?? '') !== '' ||
        !!el.querySelector('[data-pill]');
      setCanSend(has);
    };

    /** Walk the editor DOM and return a plain-text string, substituting
     *  pill labels for their span elements. */
    const getPlainText = (): string => {
      const el = editorRef.current;
      if (!el) return '';
      let out = '';
      el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          out += node.textContent;
        } else if (node instanceof HTMLElement) {
          out += node.dataset.pill ?? node.textContent ?? '';
        }
      });
      return out.trim();
    };

    const clear = () => {
      if (editorRef.current) editorRef.current.innerHTML = '';
      setCanSend(false);
    };

    const submit = () => {
      if (generating) return;
      const text = getPlainText();
      if (!text) return;
      onSend(text);
      clear();
    };

    /* ---- imperative API ------------------------------------------- */

    useImperativeHandle(ref, () => ({
      insertPill(label: string) {
        const editor = editorRef.current;
        if (!editor) return;
        editor.focus();

        const sel = window.getSelection();
        let range: Range;

        if (sel && sel.rangeCount > 0 && editor.contains(sel.anchorNode)) {
          range = sel.getRangeAt(0);
        } else {
          range = document.createRange();
          range.selectNodeContents(editor);
          range.collapse(false);
        }

        // Build the pill span
        const pill = document.createElement('span');
        pill.className = styles.inlinePill;
        pill.contentEditable = 'false';
        pill.textContent = label;
        pill.dataset.pill = label;

        range.deleteContents();
        range.insertNode(pill);

        // Trailing non-breaking space so the cursor has somewhere to land
        const space = document.createTextNode('\u00A0');
        if (pill.nextSibling) {
          pill.parentNode!.insertBefore(space, pill.nextSibling);
        } else {
          pill.parentNode!.appendChild(space);
        }

        // Move cursor after the space
        const newRange = document.createRange();
        newRange.setStartAfter(space);
        newRange.setEndAfter(space);
        sel?.removeAllRanges();
        sel?.addRange(newRange);

        checkCanSend();
      },
    }));

    /* ---- event handlers ------------------------------------------- */

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submit();
      }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
      e.preventDefault();
      const text = e.clipboardData.getData('text/plain');
      document.execCommand('insertText', false, text);
    };

    /* ---- render --------------------------------------------------- */

    return (
      <div className={styles.container}>
        <div
          ref={editorRef}
          className={styles.editor}
          contentEditable
          role="textbox"
          aria-multiline
          aria-label="Type a message"
          data-placeholder="Type a message..."
          onInput={checkCanSend}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          suppressContentEditableWarning
        />
        <div className={styles.bottomRow}>
          {leftActions && (
            <div className={styles.leftActions}>{leftActions}</div>
          )}
          {generating ? (
            <Tooltip label="Generating..." side="top">
              <button
                type="button"
                className={`${styles.sendButton} ${styles.sendButtonGenerating}`}
                aria-disabled
                aria-label="Generating"
              >
                <Icon name="pause" size={18} />
              </button>
            </Tooltip>
          ) : (
            <Tooltip
              label={canSend ? 'Send message' : 'Type message'}
              side="top"
            >
              <button
                type="button"
                className={`${styles.sendButton} ${
                  canSend ? styles.sendButtonActive : ''
                }`}
                onClick={submit}
                aria-disabled={!canSend}
                aria-label={canSend ? 'Send message' : 'Type message'}
              >
                <Icon name="arrow-up" size={18} />
              </button>
            </Tooltip>
          )}
        </div>
      </div>
    );
  }
);

export default MessageInput;
