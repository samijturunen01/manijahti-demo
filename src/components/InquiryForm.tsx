/**
 * Quote / order request (src/forms.ts → inquiryForm). Delivery comes from the build's transport:
 * the demo sends nothing ("Demoversio – viestiä ei lähetetty."), production posts to Apps Script
 * with invisible Turnstile. Jussi's number is always offered as the alternative.
 */
import type { FormValues } from '../core/forms/types'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { customerOptions, inquiryForm, serviceOptions } from '../forms'

const inputClass =
  'mt-2 block min-h-12 w-full border-2 border-line bg-white px-4 py-3 text-coal placeholder:text-steel/80 hover:border-steel focus:border-coal aria-[invalid=true]:border-[#b3261e]'
const errorClass = 'mt-2 text-sm font-semibold text-[#9f1d17]'

function Label({ form, name, children, optional }: { form: FormController; name: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={form.ids[name]} className="font-semibold text-coal">
      {children}
      {optional ? <span className="font-normal text-steel"> (vapaaehtoinen)</span> : <span aria-hidden="true"> *</span>}
    </label>
  )
}

export function InquiryForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(inquiryForm, { initialValues })
  const isGravel = form.isVisible('material')
  const isBusiness = form.isVisible('organization')

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        className="border-l-4 border-[#b3261e] bg-[#fdf0ef] p-5 text-[#7a1712] focus:outline-none [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&>p]:font-semibold"
      />
      <p className="text-sm text-steel">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <div>
        <Label form={form} name="service">
          Mitä tarvitset?
        </Label>
        <select {...form.input('service')} className={`${inputClass} cursor-pointer`}>
          <option value="">Valitse palvelu</option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <FieldError form={form} name="service" className={errorClass} />
      </div>

      <fieldset aria-describedby={form.errors.customer ? `${form.ids.customer}-error` : undefined}>
        <legend className="font-semibold text-coal">
          Tilaaja<span aria-hidden="true"> *</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {customerOptions.map((o) => {
            const props = form.option('customer', o.value)
            return (
              <label
                key={o.value}
                className={`inline-flex min-h-11 items-center gap-2 border-2 px-4 py-2 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-deep ${
                  props.checked ? 'border-coal bg-coal text-bone' : 'border-line bg-white text-coal hover:border-steel'
                }`}
              >
                <input {...props} className="size-4 accent-gold-deep" />
                {o.label}
              </label>
            )
          })}
        </div>
        <FieldError form={form} name="customer" className={errorClass} />
      </fieldset>

      {isGravel ? (
        <div>
          <Label form={form} name="material" optional>
            Materiaali ja arvioitu määrä
          </Label>
          <input {...form.input('material')} className={inputClass} placeholder="Esim. mursketta pihaan, noin 2 kuormaa" />
          <FieldError form={form} name="material" className={errorClass} />
        </div>
      ) : null}

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="location">
            Työmaan tai toimituksen osoite
          </Label>
          <input {...form.input('location')} className={inputClass} placeholder="Esim. Rantakatu 1, Joensuu" />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="schedule" optional>
            Toivottu ajankohta
          </Label>
          <input {...form.input('schedule')} className={inputClass} placeholder="Esim. viikko 22 tai heti" />
          <FieldError form={form} name="schedule" className={errorClass} />
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="name">
            Nimi
          </Label>
          <input {...form.input('name')} className={inputClass} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        {isBusiness ? (
          <div>
            <Label form={form} name="organization" optional>
              Yritys
            </Label>
            <input {...form.input('organization')} className={inputClass} />
            <FieldError form={form} name="organization" className={errorClass} />
          </div>
        ) : null}
        <div>
          <Label form={form} name="phone">
            Puhelinnumero
          </Label>
          <input {...form.input('phone')} inputMode="tel" className={inputClass} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="email" optional>
            Sähköposti
          </Label>
          <input {...form.input('email')} inputMode="email" className={inputClass} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
      </div>

      <div>
        <Label form={form} name="message" optional>
          Kerro työstä lisää
        </Label>
        <textarea {...form.input('message')} rows={5} className={inputClass} placeholder="Esim. mitä ajetaan, mistä minne, kuinka paljon ja millaista kalustoa toivot" />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <Honeypot form={form} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button {...form.submitProps} className="btn btn-coal disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-steel">
          Nopeimmin hoituu puhelimella: <PhoneLink phone={site.business.phone} location="form" className="link nowrap text-coal" />
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-semibold text-coal data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-gold-deep data-[form-status=demo]:bg-bone-2 data-[form-status=demo]:p-4 data-[form-status=error]:border-l-4 data-[form-status=error]:border-[#b3261e] data-[form-status=error]:bg-[#fdf0ef] data-[form-status=error]:p-4 data-[form-status=error]:text-[#7a1712] focus:outline-none"
      />
      <p className="border-t border-line pt-5 text-sm text-steel">
        Jos lomake ei toimi, soita <PhoneLink phone={site.business.phone} location="form_fallback" className="link nowrap text-coal" /> tai lähetä
        sähköpostia <EmailLink email={site.business.email} location="form_fallback" className="link break-all text-coal" />.
      </p>
    </form>
  )
}
