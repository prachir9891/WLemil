import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { requestJson, sendJson } from '../../shared/api.js'
import {
  Button,
  Icon,
  Modal,
  PageHeading,
  Panel,
} from '../../shared/components.jsx'
import { adminEditors, adminModules } from './schema.js'

const limit = 20
const endpointFor = (key, schema) =>
  schema.endpoint || '/api/collections/' + (schema.collection || key)
const recordUrl = (endpoint, id) =>
  id ? endpoint + '?id=' + encodeURIComponent(id) : endpoint

function RecordForm({ schema, record, submit, cancel }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function save(event) {
    event.preventDefault()
    setPending(true)
    setError('')
    try {
      await submit(Object.fromEntries(new FormData(event.currentTarget)))
    } catch (error) {
      setError(error.message)
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="cat-card" onSubmit={save}>
      <div className="cat-card-heading">
        <span className="cat-number">
          <Icon name="FileText" size={17} />
        </span>
        <div>
          <h2>{record?.id ? 'Edit details' : 'Details'}</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {schema.fields.filter(field => !(field.key === 'parent' && record?.originalUrl)).map(
          ({ key, label, type, options, required, createRequired, readOnly, pattern }) => (
            <label
              className={`field ${type === 'textarea' ? 'sm:col-span-2' : ''}`}
              key={key}
            >
              <span>{label}</span>
              {type === 'textarea' ? (
                <textarea rows={5} name={key} defaultValue={record?.[key]} />
              ) : type === 'select' ? (
                <select
                  name={key}
                  aria-label={label}
                  defaultValue={record?.[key] || options[0]}
                >
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={type}
                  name={key}
                  pattern={pattern}
                  readOnly={readOnly}
                  required={required || (createRequired && !record?.id)}
                  defaultValue={type === 'password' ? undefined : record?.[key]}
                />
              )}
            </label>
          ),
        )}
      </div>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <div className="row mt-4">
        <Button type="button" kind="secondary" onClick={cancel}>
          Cancel
        </Button>
        <Button type="submit" icon="Save" disabled={pending}>
          {pending
            ? 'Saving…'
            : record?.id
              ? 'Save changes'
              : 'Create ' + schema.name}
        </Button>
      </div>
    </form>
  )
}

function format(value, key) {
  if (!value) return '—'
  if (key === 'at')
    return new Date(value).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  if (key === 'url' && /^(\/|https:\/\/)/.test(value)) return <a href={value} target="_blank" rel="noreferrer">{value}</a>
  return value
}

export function AdminRecordList({ moduleKey, onChanged }) {
  const schema = adminModules[moduleKey]
  const [records, setRecords] = useState([])
  const [record, setRecord] = useState(null)
  const [selectedId, setSelectedId] = useState('')
  const [remove, setRemove] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [revision, reload] = useState(0)
  const [loading, setLoading] = useState(true)
  const endpoint = endpointFor(moduleKey, schema)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    requestJson(endpoint, { signal: controller.signal })
      .then((result) => setRecords(result.records))
      .catch((error) => {
        if (error.name !== 'AbortError') setError(error.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [endpoint, revision])

  const columns = schema.fields.filter(
    ({ type }) => !['textarea', 'password'].includes(type),
  )
  const results = records.filter((entry) =>
    columns.some(({ key }) =>
      String(entry[key] || '')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  )
  const pages = Math.max(1, Math.ceil(results.length / limit))
  const currentPage = Math.min(page, pages)
  const selected = records.find((entry) => entry.id === selectedId)

  return (
    <>
      <PageHeading title={schema.title} showEyebrow={false}>
        {!schema.readOnly && !schema.existingOnly && moduleKey !== 'media' &&
          (schema.createRoute ? (
            <Link to={schema.createRoute} className="btn">
              <Icon name="Plus" />
              Add {schema.name}
            </Link>
          ) : (
            <Button icon="Plus" onClick={() => setRecord({})}>
              Add {schema.name}
            </Button>
          ))}
      </PageHeading>
      <Panel className="login-history-panel">
        <div className="row between flex-wrap">
          <label className="search">
            <Icon name="Search" size={18} />
            <input
              aria-label={'Search ' + schema.title.toLowerCase()}
              value={query}
              placeholder="Search…"
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
            />
          </label>
          <button
            className="iconbtn"
            type="button"
            aria-label="Refresh records"
            onClick={() => reload(revision + 1)}
          >
            <Icon name="RefreshCw" size={18} />
          </button>
          {moduleKey === 'media' && (
            <div className="row">
              <Button kind="secondary" icon="Pencil" disabled={!selected} onClick={() => setRecord(selected)}>
                Edit
              </Button>
              <Button kind="secondary" icon="Trash2" disabled={!selected} onClick={() => { setDeleteError(''); setRemove(selected) }}>
                Delete
              </Button>
            </div>
          )}
        </div>
        {moduleKey === 'media' && <p className="muted">{records.length ? 'Select an image to edit its details or delete it.' : 'Upload an image to enable Edit and Delete.'}</p>}
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        <div className="login-history-scroll">
          <table className="login-history-table">
            <thead>
              <tr>
                {moduleKey === 'media' && <th scope="col">Select</th>}
                {columns.map(({ key, label }) => (
                  <th key={key}>{label}</th>
                ))}
                {!schema.readOnly && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {results
                .slice((currentPage - 1) * limit, currentPage * limit)
                .map((entry) => (
                  <tr key={entry.id}>
                    {moduleKey === 'media' && <td><input type="radio" name="selected-media" aria-label={'Select ' + (entry.name || 'image')} checked={selectedId === entry.id} onChange={() => setSelectedId(entry.id)} /></td>}
                    {columns.map(({ key }) => (
                      <td key={key}>{format(entry[key], key)}</td>
                    ))}
                    {!schema.readOnly && (
                      <td>
                        <div className="row">
                          <button
                            className="admin-record-action"
                            type="button"
                            aria-label={'Edit ' + (entry.name || entry.title || schema.name)}
                            onClick={() => setRecord(entry)}
                          >
                            <Icon name="Pencil" size={16} />
                            <span>Edit</span>
                          </button>
                          {schema.removable !== false && (
                            <button
                              className="admin-record-action"
                              type="button"
                              aria-label={'Delete ' + (entry.name || entry.title || schema.name)}
                              onClick={() => { setDeleteError(''); setRemove(entry) }}
                            >
                              <Icon name="Trash2" size={16} />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              {!results.length && (
                <tr>
                  <td colSpan={columns.length + (schema.readOnly ? 0 : 1) + (moduleKey === 'media' ? 1 : 0)}>
                    <div className="password-empty" role="status">
                      <Icon name="LayoutPanelTop" size={30} />
                      <h3>{loading ? 'Loading…' : 'No records found'}</h3>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <div className="login-pagination">
            <span>
              Page {currentPage} of {pages}
            </span>
            <div className="row">
              <Button
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                Previous
              </Button>
              <Button
                disabled={currentPage === pages}
                onClick={() => setPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Panel>
      {record && (
        <Modal
          title={record.id ? 'Edit ' + schema.name : 'Add ' + schema.name}
          onClose={() => setRecord(null)}
        >
          <RecordForm
            schema={schema}
            record={record}
            cancel={() => setRecord(null)}
            submit={async (values) => {
              if (moduleKey === 'retailer-orders') values.amount = { Starter: 250, Growth: 450, Professional: 1000, Business: 1750 }[values.package]
              await sendJson(recordUrl(endpoint, record.id), values)
              setRecord(null)
              reload(revision + 1)
              onChanged?.()
            }}
          />
        </Modal>
      )}
      {remove && (
        <Modal title={'Delete ' + schema.name} onClose={() => setRemove(null)}>
          <p>{moduleKey === 'seo' ? 'Clear the SEO fields for ' + (remove.name || remove.slug) + '?' : 'Delete ' + (remove.name || remove.title || schema.name) + '?'}</p>
          {deleteError && <p className="notice" role="alert">{deleteError}</p>}
          <div className="row">
            <Button kind="secondary" disabled={deleting} onClick={() => setRemove(null)}>
              Cancel
            </Button>
            <Button
              disabled={deleting}
              onClick={async () => {
                setDeleting(true)
                setDeleteError('')
                try {
                  await sendJson(recordUrl(endpoint, remove.id), {}, 'DELETE')
                  if (remove.id === selectedId) setSelectedId('')
                  reload(revision + 1)
                  onChanged?.()
                  setRemove(null)
                } catch (error) {
                  setDeleteError(error.message)
                } finally {
                  setDeleting(false)
                }
              }}
            >
              {deleting ? 'Deleting…' : 'Delete'}
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}

export function AdminRecordEditor({ editorKey }) {
  const navigate = useNavigate()
  const [list, title] = adminEditors[editorKey]
  const schema = adminModules[list]
  const back = () => navigate('/admin/' + list)

  return (
    <>
      <PageHeading title={title} showEyebrow={false} />
      <RecordForm
        schema={schema}
        cancel={back}
        submit={async (values) => {
          await sendJson(endpointFor(list, schema), values)
          back()
        }}
      />
    </>
  )
}
