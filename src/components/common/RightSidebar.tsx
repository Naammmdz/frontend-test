import { motion, AnimatePresence } from 'framer-motion';
import { DocEditor } from '@/components/doc/DocEditor';
import { useUIState, useUIActions } from '@/store/useUIStore';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AIBar } from './AIBar';
import { DocSidebar } from './DocSidebar';

export function RightSidebar() {
  const { isDocPanelOpen, activeDocId } = useUIState();
  const { closeDocPanel } = useUIActions();

  return (
    <AnimatePresence>
      {isDocPanelOpen() && activeDocId && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: '0%' }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="w-[48rem] max-w-2xl bg-white shadow-2xl rounded-l-2xl border-l flex flex-col absolute right-0 top-0 h-full z-20"
        >
          <div className="flex items-center justify-between p-4 border-b">
            <AIBar />
            <Button variant="ghost" size="icon" onClick={closeDocPanel}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex flex-1 overflow-hidden">
            <div className="flex-1">
              <DocEditor />
            </div>
            <DocSidebar docId={activeDocId} />
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
