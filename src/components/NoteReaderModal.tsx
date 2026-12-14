import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Download,
  ThumbsUp,
  X,
} from 'lucide-react';
import type { StudyNote } from '../types/noteshare';
import { MarkdownViewer } from './MarkdownViewer';

interface NoteReaderModalProps {
  note: StudyNote | null;
  isLiked: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleLike: (noteId: string) => void;
  onToggleSave: (noteId: string) => void;
  onDownload: (noteId: string) => void;
}

export function NoteReaderModal({
  note,
  isLiked,
  isSaved,
  onClose,
  onToggleLike,
  onToggleSave,
  onDownload,
}: NoteReaderModalProps) {
  const [downloadedRecently, setDownloadedRecently] = useState(false);

  useEffect(() => {
    setDownloadedRecently(false);
  }, [note?.id]);

  useEffect(() => {
    if (!note) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [note, onClose]);

  if (!note) return null;

  const handleDownloadClick = () => {
    const fileHeader = `${note.title}\nFan: ${note.subject} | Sinf: ${note.grade}-sinf | Tur: ${note.type}\nMuallif: ${note.author} | Sana: ${note.createdAt}\n\n---\n\n`;
    const blob = new Blob([fileHeader + note.content], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeSlug = note.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    link.href = url;
    link.download = `${safeSlug || 'konspekt'}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onDownload(note.id);
    setDownloadedRecently(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-white">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-blue-700 font-semibold">{note.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{note.grade}-sinf</span>
              <span aria-hidden="true">·</span>
              <span>{note.type}</span>
              <span aria-hidden="true">·</span>
              <span>{note.readMinutes} daqiqa o‘qish</span>
            </div>
            <h2
              id="reader-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900 leading-snug"
            >
              {note.title}
            </h2>
            <p className="text-xs text-slate-500">
              Muallif: <span className="text-slate-700 font-medium">{note.author}</span>
              <span aria-hidden="true"> · </span>
              <span>{note.createdAt}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{note.downloads} marta yuklangan</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-8 shadow-xs max-w-2xl mx-auto">
            <p className="text-sm text-slate-600 pb-4 mb-5 border-b border-slate-200">
              {note.summary}
            </p>
            <MarkdownViewer content={note.content} />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike(note.id)}
              aria-pressed={isLiked}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isLiked
                  ? 'border-blue-300 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ThumbsUp className="w-4 h-4" aria-hidden="true" />
              <span>Foydali</span>
              <span className="tabular-nums font-semibold">{note.likes}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(note.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSaved
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span>{isSaved ? 'Saqlangan' : 'Saqlash'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadClick}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {downloadedRecently ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Yuklab olindi (.md)</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Yuklab olish</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
