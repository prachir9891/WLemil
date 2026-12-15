import * as React from 'react'
import {
  readLocal,
  writeLocal,
  saveLocalFile,
  deleteLocalFile,
} from '../../shared/storage.js'
import { useWorkspace, Icon } from '../../shared/components.jsx'

function DocumentUpload({
  label: r,
  storageKey: d,
  onChange: h,
  accept: s = 'image/*,application/pdf',
}) {
  const [k, f] = React.useState(readLocal('filename-' + d, '')),
    { notify: x } = useWorkspace()
  return (
    <label className={'upload ' + (k ? 'uploaded' : '')}>
      <Icon name={k ? 'FileCheck2' : 'CloudUpload'} size={29} />
      <strong>{r}</strong>
      <span>{k || 'Choose image or PDF · up to 10 MB'}</span>
      <input
        type={'file'}
        accept={s}
        onChange={async (M) => {
          const p = M.target.files[0]
          if (p) {
            if (p.size > 10 * 1024 * 1024) {
              x('Choose a file smaller than 10 MB.')
              return
            }
            try {
              ;(await saveLocalFile(d, p),
                f(p.name),
                writeLocal('filename-' + d, p.name),
                h?.(p.name))
            } catch {
              x('Unable to save this file. Please try again.')
            }
          }
        }}
      />
      {k && (
        <button
          type={'button'}
          className={'textbtn'}
          onClick={async (M) => {
            M.preventDefault()
            try {
              ;(await deleteLocalFile(d),
                f(''),
                writeLocal('filename-' + d, ''),
                h?.(''))
            } catch {
              x('Could not remove the file. Please try again.')
            }
          }}
        >
          {'Remove / replace'}
        </button>
      )}
    </label>
  )
}

export { DocumentUpload }
