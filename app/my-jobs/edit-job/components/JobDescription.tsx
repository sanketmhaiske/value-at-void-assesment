import dynamic from 'next/dynamic'

const TinyMceEditor = dynamic(() => import('@/components/textEditor/mce'), {
    ssr: false
})

export function JobDescription({ initialValue, setEditorData }: any) {
    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Job Descriptions</h2>
            <TinyMceEditor
                initialValue={initialValue}
                onChange={setEditorData || "<p></p>"}
            />
        </div>
    )
}