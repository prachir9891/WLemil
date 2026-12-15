import { useEffect, useState } from 'react'
import { requestJson, sendJson } from '../../shared/api.js'
import { PageHeading, Panel, Button } from '../../shared/components.jsx'
export function EmailDelivery() {
  const [data, setData] = useState(null), [error, setError] = useState(''), [revision, reload] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    requestJson('/api/email', { signal: controller.signal }).then(setData).catch(error => { if (error.name !== 'AbortError') setError(error.message) })
    return () => controller.abort()
  }, [revision])
  return <><PageHeading title="Email Delivery"><Button onClick={() => reload(value => value + 1)}>Refresh</Button></PageHeading><Panel>{error && <p role="alert">{error}</p>}{data && <><p>{data.enabled && data.configured ? 'Email delivery is enabled. Queued messages are processed automatically.' : 'Email delivery is disabled. Configure the email provider environment variables and enable delivery to send enquiry notifications.'}</p><div className="login-history-scroll"><table className="login-history-table"><thead><tr><th>Recipient</th><th>Status</th><th>Attempts</th><th>Last error</th><th>Action</th></tr></thead><tbody>{data.records.map(item => <tr key={item.id}><td>{item.recipient}</td><td>{item.state}</td><td>{item.attempts}</td><td>{item.last_error || '—'}</td><td>{item.state === 'failed' && <Button onClick={async () => { try { await sendJson('/api/email?id=' + item.id, {}); reload(value => value + 1) } catch (error) { setError(error.message) } }}>Retry</Button>}</td></tr>)}</tbody></table>{!data.records.length && <p>No email deliveries have been queued.</p>}</div></>}</Panel></>
}
