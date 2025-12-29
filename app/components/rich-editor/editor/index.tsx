import { useEditor, EditorContent, EditorContext } from '@tiptap/react'
import * as Y from "yjs";
import type { ExtensionsOptions } from '../extensions';
import { useEffect, useMemo, useRef } from 'react';
import { HocuspocusProvider, type HocuspocusProviderConfiguration } from '@hocuspocus/provider';
import extensions from '../extensions';
import RichToolbar from '../toolbar';
import { Separator } from '~/components/base/separator';

type RichEditorProps = Pick<ExtensionsOptions, 'collaboration' | 'user'> & {
    documentId?: string;
    share?: string;
}

export default function Editor({ documentId, user, collaboration, share }: RichEditorProps) {
    const provider = useRef<HocuspocusProvider>(undefined)
    const providerConfig = useMemo(() => {
        if (!collaboration) return undefined;
        return {
            name: documentId,
            url: '',
            document: new Y.Doc(),
            token: share,
        } as HocuspocusProviderConfiguration
    }, [documentId, user, collaboration, share]);

    const extensionsList = extensions();

    const editor = useEditor({
        immediatelyRender: true,
        shouldRerenderOnTransaction: false,
        enableContentCheck: true,
        editorProps: {
            attributes: {
                autocomplete: "off",
                autocorrect: "off",
                autocapitalize: "off",
                "aria-label": "Main content area, start typing to enter text.",
                class: "richeditor",
            },
        },
        extensions: extensionsList, // define your extension array
        content: '', // initial content
    })

    const providerValue = useMemo(() => ({ editor }), [editor])

    useEffect(() => {
        if (providerConfig && !provider.current) {
            provider.current = new HocuspocusProvider(providerConfig);
        }
    }, [providerConfig])

    return (
        <div className="min-w-3xl h-full ">
            <EditorContext.Provider value={providerValue}>
                <RichToolbar />
                <Separator />
                <EditorContent editor={editor} />
            </EditorContext.Provider>
        </div>
    );
}