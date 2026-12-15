import * as React from 'react'
import { useLocation } from 'react-router-dom'
import { Login } from '../features/account/Login.jsx'
import { Registration } from '../features/account/Registration.jsx'
import { assetBase } from '../features/operations/fixtures.js'
import { getSession, sendJson } from '../shared/api.js'
import { WorkspaceContext, Icon } from '../shared/components.jsx'
import { readLocal, writeLocal } from '../shared/storage.js'
import { WorkspaceLayout } from './WorkspaceLayout.jsx'

function WorkspaceApp() {
  const location = useLocation()
  const [session, setSession] = React.useState(null)
  const [failed, setFailed] = React.useState(false)
  const [sessionAttempt, setSessionAttempt] = React.useState(0)
  const [message, setMessage] = React.useState('')
  const [statuses, setStatuses] = React.useState(() =>
    readLocal('emi-statuses', {}),
  )
  const timeout = React.useRef(null)

  React.useEffect(() => {
    const controller = new AbortController()
    setFailed(false)
    getSession({ signal: controller.signal })
      .then(setSession)
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true)
      })
    return () => controller.abort()
  }, [sessionAttempt])

  React.useEffect(() => {
    document.title = session?.authenticated
      ? 'Mobile EMI Locker — Admin Panel'
      : 'Mobile EMI Locker Super Admin Login | Developed By Devolyt Technologies'
    return () => clearTimeout(timeout.current)
  }, [session?.authenticated])

  function notify(text) {
    clearTimeout(timeout.current)
    setMessage(text)
    timeout.current = setTimeout(() => setMessage(''), 5000)
  }

  async function setProfile(profile) {
    try {
      const result = await sendJson('/api/profile', profile)
      setSession((current) => ({ ...current, user: result.profile }))
      notify('Profile updated successfully.')
    } catch (error) {
      notify(error.message)
    }
  }

  async function logout() {
    try {
      await sendJson('/api/v1/admin/auth/logout')
      setSession({ authenticated: false, user: null })
    } catch (error) {
      notify(error.message)
    }
  }

  function updateStatus(id, status) {
    setStatuses((current) => {
      const next = { ...current, [id]: status }
      writeLocal('emi-statuses', next)
      return next
    })
  }

  return (
    <WorkspaceContext.Provider
      value={{
        profile: session?.user,
        setProfile,
        notify,
        logout,
        updateStatus,
        statuses,
      }}
    >
      {!session && failed ? (
        <Login
          unavailable
          onRetry={() => setSessionAttempt((attempt) => attempt + 1)}
        />
      ) : !session ? (
        <main className="session-check" aria-busy="true">
          <img
            src={assetBase + 'mobile-emi-locker-logo.svg'}
            alt="Mobile EMI Locker"
          />
        </main>
      ) : session.authenticated ? (
        <WorkspaceLayout />
      ) : location.pathname === '/register' ? (
        <Registration
          onRegistered={() =>
            setSession((current) => ({ ...current, canSetUp: false }))
          }
        />
      ) : (
        <Login
          key={location.pathname}
          canSetUp={session.canSetUp}
          onLogin={(user) => setSession({ authenticated: true, user })}
        />
      )}
      {message && (
        <div role="status" className="toast">
          <Icon name="Info" />
          {message}
        </div>
      )}
    </WorkspaceContext.Provider>
  )
}

export { WorkspaceApp }
