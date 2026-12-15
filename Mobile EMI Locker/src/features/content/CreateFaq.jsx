import { Link, useNavigate, useOutletContext } from 'react-router-dom'
import { MessageCircleQuestion, Save } from '../../shared/icons.js'
import { FaqHeading } from './FaqHeading.jsx'
export function CreateFaq() {
  const navigate = useNavigate()
  const {
    editing: editing,
    question: question,
    setQuestion: setQuestion,
    answer: answer,
    setAnswer: setAnswer,
    setFaqs: setFaqs,
    resetForm: resetForm,
    setNotice: setNotice,
  } = useOutletContext()
  return (
    <>
      <FaqHeading
        title={editing ? 'Edit FAQ' : 'Create FAQ'}
        description="Clear questions. Helpful answers."
      />
      <form
        className={'cat-card faq-create'}
        onSubmit={async (event) => {
          event.preventDefault()
          const saved = await setFaqs(current => editing ? current.map(item => item.id === editing ? { ...item, q: question.trim(), a: answer.trim() } : item) : [...current, { id: crypto.randomUUID(), q: question.trim(), a: answer.trim() }])
          if (!saved) { setNotice('FAQ could not be saved. Please reload and try again.'); return }
          resetForm(); setNotice('FAQ saved.'); navigate('/admin/faqs')
        }}
      >
        <div className={'cat-card-heading'}>
          <span className={'cat-number'}>
            <MessageCircleQuestion size={21} />
          </span>
          <div>
            <h2>{'Question & Answer'}</h2>
            <p>{'Keep each answer focused and easy to understand.'}</p>
          </div>
        </div>
        <div className={'faq-form-fields'}>
          <label className={'cat-field'}>
            <span>
              {'Question '}
              <b>{'*'}</b>
              <small>
                {question.length}
                {'/250'}
              </small>
            </span>
            <input
              required={!0}
              maxLength={250}
              value={question}
              onChange={(Z) => setQuestion(Z.target.value)}
              placeholder={'What would your visitors like to know?'}
            />
          </label>
          <label className={'cat-field'}>
            <span>
              {'Answer '}
              <b>{'*'}</b>
            </span>
            <textarea
              required={!0}
              rows={8}
              value={answer}
              onChange={(Z) => setAnswer(Z.target.value)}
              placeholder={'Write a clear, helpful answer.'}
            />
          </label>
        </div>
        <div className={'faq-form-footer'}>
          <Link className={'cat-cancel'} to={'/admin/faqs'}>
            {'Cancel'}
          </Link>
          <button className={'cat-save'}>
            <Save size={16} />
            {editing ? 'Update FAQ' : 'Create FAQ'}
          </button>
        </div>
      </form>
    </>
  )
}
