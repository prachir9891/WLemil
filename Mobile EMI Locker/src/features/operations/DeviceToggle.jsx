import * as React from 'react'
import { readLocal, writeLocal } from '../../shared/storage.js'
import { Icon } from '../../shared/components.jsx'

function DeviceToggle({ label: r, icon: d = 'ShieldCheck', store: h }) {
  const [s, k] = React.useState(readLocal('toggle-' + h, !1))
  return (
    <div className={'toggle-card'}>
      <span className={'mini-icon'}>
        <Icon name={d} />
      </span>
      <span className={'grow'}>{r}</span>
      <button
        role={'switch'}
        aria-checked={s}
        aria-label={r}
        className={'switch ' + (s ? 'on' : '')}
        onClick={() => {
          ;(k(!s), writeLocal('toggle-' + h, !s))
        }}
      >
        <span />
      </button>
    </div>
  )
}

export { DeviceToggle }
