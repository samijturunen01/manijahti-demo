/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Manijahti Oy: mirrors the quote/order request (src/forms.ts → inquiryForm). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Manijahti Oy',
  senderName: 'Manijahti – verkkosivujen lomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#D6BB55',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'service',
      label: 'Palvelu',
      required: true,
      max: 200,
      options: {
        asfaltti: 'Asfalttikuljetus tai asfalttikoneen siirto',
        murske: 'Sora, sepeli tai kalliomurske',
        maansiirto: 'Maansiirto tai maa-aineskuljetus',
        maanrakennus: 'Kaivinkone-, kuormaaja- tai tiehöylätyö',
        nosturi: 'Nosturiautotyö',
        konesiirto: 'Koneen tai laitteen siirto lavetilla',
        talvi: 'Talvikunnossapito, turve- tai hakekuljetus',
        muu: 'Muu tai en ole varma',
      },
    },
    { key: 'customer', label: 'Tilaaja', required: true, max: 200, options: { yritys: 'Yritys tai yhteisö', yksityinen: 'Yksityinen' } },
    { key: 'material', label: 'Materiaali ja arvioitu määrä', max: 120 },
    { key: 'location', label: 'Työmaan tai toimituksen osoite', required: true, max: 120 },
    { key: 'schedule', label: 'Toivottu ajankohta', max: 80 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'organization', label: 'Yritys', max: 100 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
    { key: 'message', label: 'Viesti', max: 2000, type: 'long' },
  ],
}
