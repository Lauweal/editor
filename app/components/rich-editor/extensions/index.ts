import type { Extensions } from "@tiptap/core";
import type * as Y from "yjs";
import { HocuspocusProvider } from "@hocuspocus/provider";
import StarterKit from "@tiptap/starter-kit";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import Placeholder from '@tiptap/extension-placeholder'
import Text from '@tiptap/extension-text'
import { Underline } from '@tiptap/extension-underline';
import { Highlight } from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { TaskList, TaskItem } from "@tiptap/extension-list";
import Typography from "@tiptap/extension-typography";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCaret from "@tiptap/extension-collaboration-caret";
import { CharacterCount } from '@tiptap/extensions'
import { ImageUploadNode } from "./image-upload";
import { MAX_FILE_SIZE, randomElement, userColors } from "../constants";
import { handleImageUpload } from "./image-upload/utils";

const base: Extensions = [
    StarterKit.configure({
        horizontalRule: false,
        link: {
            openOnClick: false,
            enableClickSelection: true,
        },
    }),
    HorizontalRule,
    Paragraph,
    Document,
    Text,
    TextAlign.configure({ types: ["heading", "paragraph"] }),
    TaskList,
    TaskItem.configure({ nested: true }),
    Highlight.configure({ multicolor: true }) as any,
    Image,
    Typography,
    Superscript,
    Underline,
    Subscript,
    ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: handleImageUpload,
        onError: (error) => console.error("Upload failed:", error),
    }),
    Placeholder.configure({
        placeholder: 'Write a text to add comments …',
    }),
]

export type ExtensionsOptions = {
    user?: string;
    collaboration?: boolean;
    provider?: HocuspocusProvider;
    document?: Y.Doc;
}

export default function extensions(options?: ExtensionsOptions): Extensions {
    const plus: Extensions = [];
    if (options?.collaboration && options.provider && options.document) {
        plus.push(Collaboration.extend().configure({
            document: options.document
        }))
        plus.push(CollaborationCaret.extend().configure({
            provider: options.provider,
            user: {
                name: options.user || "Anonymous",
                color: randomElement(userColors),
            }
        }))
        plus.push(Collaboration.extend().configure({
            document: options.document,
        }));
    }
    return base.concat(plus);
}