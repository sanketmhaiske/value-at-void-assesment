'use client'

import { Editor } from '@tinymce/tinymce-react'
import { useEffect, useRef } from 'react'

export default function TextEditor({ onChange, initialValue }: any) {
    const editorRef: any = useRef(null)
    const initValueRef = useRef(initialValue);

    return (
        <Editor
            apiKey={process.env.TINY_EDITOR_KEY as string}
            onInit={(evt, editor) => (editorRef.current = editor)}
            init={{
                height: 640,
                width: '100%',
                border: 'none',
                menubar: true,
                plugins: [
                    'lists',
                    'link',
                    'image',
                    'code',
                    'table',
                    'codesample',
                    'code',
                    'media',
                ],
                toolbar: 'undo redo | bold italic underline | \
           bullist numlist | link image media | blocks | \
           forecolor backcolor | blockquote codesample hr  | ',

                content_style: `
                    body {
                        line-height: 1;
                        outline: none !important;
                    }
                    body:focus {
                        outline: none !important;
                         box-shadow: none !important;
                    }    
                `,

                images_upload_handler: async (blobInfo: any) => {
                    const formData = new FormData()
                    formData.append('file', blobInfo.blob())

                    const response = await fetch(`${process.env.API_URL}/upload/course/assets?type=image`, {
                        method: 'POST',
                        headers: {
                            'authorization': `${localStorage.getItem('token')}`
                        },
                        body: formData
                    })
                    const { filename } = await response.json();
                    return filename;
                }
            }}
            initialValue={initValueRef?.current}
            onEditorChange={(content) => {
                onChange(content)
            }}
        />
    )
}