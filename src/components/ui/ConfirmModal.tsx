import { AlertTriangle, Trash2 } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
}

function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = '¿Estás seguro?',
  message = 'Esta acción no se puede deshacer.',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'default',
}: ConfirmModalProps) {
  const isDanger = variant === 'danger';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      footer={
        <>
          <Button variant="ghost" size="small" onClick={onClose}>
            {cancelText}
          </Button>
          <Button
            variant={isDanger ? 'danger' : 'primary'}
            size="small"
            onClick={() => { onConfirm(); onClose(); }}
          >
            {confirmText}
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center text-center gap-4 py-2">
        <div
          className={
            isDanger
              ? 'w-14 h-14 rounded-full flex items-center justify-center bg-[#EF4444]/15 dark:bg-[#ff0055]/15'
              : 'w-14 h-14 rounded-full flex items-center justify-center bg-[#F59E0B]/15 dark:bg-[#FBBF24]/15'
          }
        >
          {isDanger ? (
            <Trash2 size={28} className="text-[#EF4444] dark:text-[#ff0055]" />
          ) : (
            <AlertTriangle size={28} className="text-[#F59E0B] dark:text-[#FBBF24]" />
          )}
        </div>
        <div>
          <h3 className="text-base font-semibold font-heading text-slate-900 dark:text-slate-50 mb-1">
            {title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-white/60">{message}</p>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmModal;
