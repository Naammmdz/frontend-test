import { useEffect, useRef } from 'react';
import { Editor, rootCtx, defaultValueCtx } from '@milkdown/core';
import { nord } from '@milkdown/theme-nord';
import { ReactEditor, useEditor } from '@milkdown/react';
import { commonmark } from '@milkdown/preset-commonmark';
import { listener, listenerCtx } from '@milkdown/plugin-listener';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useUIState } from '@/store/useUIStore';
import { useDebouncedCallback } from 'use-debounce';
import { replaceAll } from '@milkdown/utils';

export const DocEditor = () => {
  const { activeDocId } = useUIState();
  const doc = useQuery(api.docs.getDoc, activeDocId ? { id: activeDocId } : 'skip');
  const updateDocContent = useMutation(api.docs.updateDocContent);
  const editorRef = useRef<Editor | null>(null);

  const debouncedUpdate = useDebouncedCallback((markdown: string) => {
    if (activeDocId && markdown !== doc?.content) {
      updateDocContent({ id: activeDocId, content: markdown });
    }
  }, 1000);

  const { editor, loading, getInstance } = useEditor((root) =>
    Editor.make()
      .config((ctx) => {
        ctx.set(rootCtx, root);
        ctx.set(defaultValueCtx, doc?.content || ' ');
        ctx.get(listenerCtx).markdownUpdated((_, markdown) => {
          debouncedUpdate(markdown);
        });
      })
      .use(nord)
      .use(commonmark)
      .use(listener)
  );

  useEffect(() => {
    const instance = getInstance();
    editorRef.current = instance;
    return () => {
        editorRef.current = null;
    }
  }, [getInstance]);

  useEffect(() => {
    const editor = editorRef.current;
    if (editor && doc?.content) {
      editor.action(replaceAll(doc.content, true));
    }
  }, [doc?.content, editorRef]);

  if (!activeDocId) return null;

  if (loading || !doc) {
    return <div>Loading document...</div>;
  }

  return (
    <div className="prose prose-lg p-8 h-full overflow-y-auto focus:outline-none">
      <ReactEditor editor={editor} />
    </div>
  );
};
