import { KycSubmissions } from './KycSubmissions.jsx'
import * as React from 'react'
import { Link } from 'react-router-dom'
import { encodeFile, readLocal, readLocalFile } from '../../shared/storage.js'
import { submitWorkspaceRecord } from '../../shared/api.js'
import {
  useWorkspace,
  Icon,
  Button,
  PageHeading,
  Panel,
} from '../../shared/components.jsx'
import { DocumentUpload } from './DocumentUpload.jsx'

function RetailerKyc() {
  const [revision, setRevision] = React.useState(0)
  const r = [
      'Identity Proof Front',
      'Identity Proof Back',
      'PAN Card',
      'Shop Proof',
      'Bank Account Proof',
    ],
    [d, h] = React.useState(r.map((k) => readLocal('filename-kyc-' + k, ''))),
    { notify: s } = useWorkspace()
  return (
    <>
      <Link className={'back'} to={'/account'}>
        <Icon name={'ArrowLeft'} />
        {'My Account'}
      </Link>
      <PageHeading
        title={'Retailer KYC'}
        sub={'Upload your documents for your retailer profile.'}
      />
      <Panel>
        <div className={'row between'}>
          <h2>{'Document checklist'}</h2>
          <span className={'pill'}>
            {d.filter(Boolean).length}
            {' / 5 uploaded'}
          </span>
        </div>
        <div className={'progress'}>
          <span
            style={{
              width: (d.filter(Boolean).length / 5) * 100 + '%',
            }}
          />
        </div>
        <p className={'notice'}>
          {'Upload the required files, then submit them for workspace review.'}
        </p>
        <div className={'upload-grid'}>
          {r.map((k, f) => (
            <DocumentUpload
              label={k}
              storageKey={'kyc-' + k}
              onChange={(x) => h((M) => M.map((p, v) => (f === v ? x : p)))}
              key={k}
            />
          ))}
        </div>
        <Button
          disabled={d.some((k) => !k)}
          icon={'ShieldCheck'}
          onClick={async () => {
            try {
              const documents = await Promise.all(
                r.map(async (label, index) => {
                  const file = await readLocalFile('kyc-' + label)
                  if (!file)
                    throw new Error('Upload ' + label + ' before submitting.')
                  return { label, name: d[index], data: await encodeFile(file) }
                }),
              )
              await submitWorkspaceRecord('kyc', {
                documents,
                status: 'pending',
              })
              s('Documents submitted for workspace review.')
              setRevision(value => value + 1)
            } catch (error) {
              s(error.message)
            }
          }}
        >
          {'Review documents'}
        </Button>
      </Panel>
      <KycSubmissions revision={revision} />
    </>
  )
}

export { RetailerKyc }
