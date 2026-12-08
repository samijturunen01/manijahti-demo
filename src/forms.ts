/**
 * PROJECT FORM REGISTRY – Manijahti has one form: the quote/order request on the contact page
 * (contractors, municipalities and private customers ordering gravel). apps-script/Site.js
 * mirrors it (apps-script/site-sync.test.ts).
 *
 * Phone is required because Jussi answers by calling back; e-mail is optional. The material and
 * amount field appears only for gravel and crushed rock, the company field only for businesses.
 */
import type { FormSpec } from './core/forms/types'

export const serviceOptions = [
  { value: 'asfaltti', label: 'Asfalttikuljetus tai asfalttikoneen siirto' },
  { value: 'murske', label: 'Sora, sepeli tai kalliomurske' },
  { value: 'maansiirto', label: 'Maansiirto tai maa-aineskuljetus' },
  { value: 'maanrakennus', label: 'Kaivinkone-, kuormaaja- tai tiehöylätyö' },
  { value: 'nosturi', label: 'Nosturiautotyö' },
  { value: 'konesiirto', label: 'Koneen tai laitteen siirto lavetilla' },
  { value: 'talvi', label: 'Talvikunnossapito, turve- tai hakekuljetus' },
  { value: 'muu', label: 'Muu tai en ole varma' },
] as const

export const customerOptions = [
  { value: 'yritys', label: 'Yritys tai yhteisö' },
  { value: 'yksityinen', label: 'Yksityinen' },
] as const

export const inquiryForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'service', label: 'Mitä tarvitset?', type: 'select', required: true, options: serviceOptions },
    { name: 'customer', label: 'Tilaaja', type: 'radio', required: true, options: customerOptions },
    {
      name: 'material',
      label: 'Materiaali ja arvioitu määrä',
      type: 'text',
      maxLength: 120,
      showWhen: (v) => v.service === 'murske',
    },
    { name: 'location', label: 'Työmaan tai toimituksen osoite', type: 'text', required: true, maxLength: 120, autoComplete: 'street-address' },
    { name: 'schedule', label: 'Toivottu ajankohta', type: 'text', maxLength: 80 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'organization', label: 'Yritys', type: 'text', maxLength: 100, autoComplete: 'organization', showWhen: (v) => v.customer === 'yritys' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
    { name: 'message', label: 'Kerro työstä lisää', type: 'textarea', maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: inquiryForm,
}

/** Plain names of the collected data for the privacy notice (some labels are questions). */
export const privacyFieldNames = [
  'tarvittava palvelu',
  'tilaajan tyyppi (yritys tai yksityinen)',
  'materiaali ja määrä',
  'työmaan tai toimituksen osoite',
  'toivottu ajankohta',
  'nimi',
  'yritys',
  'puhelinnumero',
  'sähköposti',
  'viesti',
]
