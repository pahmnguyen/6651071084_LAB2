import { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface Notice { id: number; text: string; warning?: boolean }

export function Toast({ notice, close }: { notice: Notice | null; close: () => void }) {
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(close, notice.warning ? 8000 : 4500);
    return () => window.clearTimeout(timer);
  }, [notice, close]);
  return <div className="toast-region">
    <div role="status" aria-live="polite" aria-atomic="true">
      {notice && <div className="toast">
        {notice.warning ? <Info size={21} aria-hidden="true" /> : <CheckCircle2 size={21} aria-hidden="true" />}
        <span>{notice.text}</span>
        <button onClick={close} aria-label="Đóng thông báo"><X size={18} /></button>
      </div>}
    </div>
  </div>;
}
