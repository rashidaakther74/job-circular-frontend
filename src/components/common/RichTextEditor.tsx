'use client';

import { useState, useRef, useEffect } from 'react';
import {
    Bold,
    Italic,
    Underline,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Table,
    Link as LinkIcon,
    Eraser,
} from 'lucide-react';

interface RichTextEditorProps {
    name: string;
    initialValue?: string;
    placeholder?: string;
    minHeight?: string;
    required?: boolean;
}

export default function RichTextEditor({
    name,
    initialValue = '',
    placeholder = 'Write content here...',
    minHeight = '140px',
    required = false,
}: RichTextEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const [content, setContent] = useState(initialValue);

    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== initialValue) {
            editorRef.current.innerHTML = initialValue;
        }
    }, [initialValue]);

    const executeCommand = (command: string, value: string | undefined = undefined) => {
        if (typeof document !== 'undefined') {
            document.execCommand(command, false, value);
            if (editorRef.current) {
                setContent(editorRef.current.innerHTML);
            }
        }
    };

    const handleInput = () => {
        if (editorRef.current) {
            setContent(editorRef.current.innerHTML);
        }
    };

    const insertTable = () => {
        const rows = prompt('Number of rows:', '3');
        const cols = prompt('Number of columns:', '3');
        const r = parseInt(rows || '0', 10);
        const c = parseInt(cols || '0', 10);

        if (r > 0 && c > 0) {
            let tableHtml = '<table border="1" style="width:100%; border-collapse:collapse; margin:10px 0;"><thead><tr>';
            for (let j = 0; j < c; j++) {
                tableHtml += `<th style="border:1px solid #CBD5E1; padding:8px; background:#F8FAFC;">Header ${j + 1}</th>`;
            }
            tableHtml += '</tr></thead><tbody>';
            for (let i = 0; i < r - 1; i++) {
                tableHtml += '<tr>';
                for (let j = 0; j < c; j++) {
                    tableHtml += '<td style="border:1px solid #CBD5E1; padding:8px;">Data</td>';
                }
                tableHtml += '</tr>';
            }
            tableHtml += '</tbody></table><p><br></p>';
            executeCommand('insertHTML', tableHtml);
        }
    };

    const insertLink = () => {
        const url = prompt('Enter link URL (https://...):', 'https://');
        if (url && url !== 'https://') {
            executeCommand('createLink', url);
        }
    };

    return (
        <div
            style={{
                border: '1px solid var(--border-strong, #CBD5E1)',
                borderRadius: '8px',
                overflow: 'hidden',
                background: 'var(--bg-card, #FFFFFF)',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Hidden input to pass rich text to Server Action FormData */}
            <input type="hidden" name={name} value={content} required={required} />

            {/* Editor Toolbar */}
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.45rem 0.65rem',
                    background: 'var(--bg-subtle, #F8FAFC)',
                    borderBottom: '1px solid var(--border-subtle, #E2E8F0)',
                }}
            >
                <button
                    type="button"
                    onClick={() => executeCommand('formatBlock', '<h2>')}
                    title="Heading 2"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Heading2 size={15} />
                </button>
                <button
                    type="button"
                    onClick={() => executeCommand('formatBlock', '<h3>')}
                    title="Heading 3"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Heading3 size={15} />
                </button>
                <button
                    type="button"
                    onClick={() => executeCommand('formatBlock', '<p>')}
                    title="Paragraph"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    P
                </button>

                <span style={dividerStyle} />

                <button
                    type="button"
                    onClick={() => executeCommand('bold')}
                    title="Bold"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Bold size={15} />
                </button>
                <button
                    type="button"
                    onClick={() => executeCommand('italic')}
                    title="Italic"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Italic size={15} />
                </button>
                <button
                    type="button"
                    onClick={() => executeCommand('underline')}
                    title="Underline"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Underline size={15} />
                </button>

                <span style={dividerStyle} />

                <button
                    type="button"
                    onClick={() => executeCommand('insertUnorderedList')}
                    title="Bullet List"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <List size={15} />
                </button>
                <button
                    type="button"
                    onClick={() => executeCommand('insertOrderedList')}
                    title="Numbered List"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <ListOrdered size={15} />
                </button>

                <span style={dividerStyle} />

                <button
                    type="button"
                    onClick={insertTable}
                    title="Insert Table"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Table size={15} />
                </button>
                <button
                    type="button"
                    onClick={insertLink}
                    title="Add Link"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <LinkIcon size={15} />
                </button>

                <span style={dividerStyle} />

                <button
                    type="button"
                    onClick={() => executeCommand('removeFormat')}
                    title="Clear Formatting"
                    className="toolbar-btn"
                    style={btnStyle}
                >
                    <Eraser size={15} />
                </button>
            </div>

            {/* Editable Content Area */}
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                onBlur={handleInput}
                data-placeholder={placeholder}
                style={{
                    minHeight,
                    maxHeight: '400px',
                    overflowY: 'auto',
                    padding: '0.85rem 1rem',
                    outline: 'none',
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                    color: 'var(--text-primary, #0F172A)',
                }}
                className="prose max-w-none empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 focus:empty:before:content-none"
            />
        </div>
    );
}

const btnStyle: React.CSSProperties = {
    background: 'transparent',
    border: 'none',
    padding: '0.35rem 0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    color: '#475569',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '0.82rem',
};

const dividerStyle: React.CSSProperties = {
    width: '1px',
    height: '18px',
    background: '#CBD5E1',
    margin: '0 0.25rem',
};