/**
 * PROJECT ROUTE REGISTRY – Manijahti Oy (Apollo). Pure data: Playwright and Node load it too.
 * Information architecture and customer journeys: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { faqArea, faqDrivers, faqLong, faqOrder, faqPrice, faqPrivate, services, type FaqItem, type ServiceId } from './data/content'

const area = site.business.areaServed

export const servicesFaq: FaqItem[] = [faqPrice, faqArea, faqPrivate, faqLong]
export const contactFaq: FaqItem[] = [faqOrder, faqPrice, faqArea, faqDrivers]
export const serviceFaq: Record<ServiceId, FaqItem[]> = {
  asfaltti: [faqLong, faqArea, faqPrice],
  murske: [faqOrder, faqPrivate, faqPrice],
  maanrakennus: [faqPrice, faqPrivate, faqArea],
  talvi: [faqLong, faqArea, faqPrice],
}

const meta: Record<ServiceId, { title: string; description: string; breadcrumb: string }> = {
  asfaltti: {
    title: 'Asfalttikuljetukset ja asfalttikoneiden siirrot',
    breadcrumb: 'Asfalttikuljetukset',
    description:
      'Asfalttimassan ajo kourulava-automaattikaseteilla ja asfalttikoneiden siirrot omilla lavetteilla. Manijahti Oy, Joensuu – työmaat koko Suomessa.',
  },
  murske: {
    title: 'Sora, sepeli ja kalliomurske Joensuussa',
    breadcrumb: 'Sora ja murske',
    description:
      'CE-merkitty kalliomurske omalta louhokselta, sorat ja sepelit perille toimitettuna sekä maansiirtokuljetukset. Tilaa soittamalla 0500 182 281.',
  },
  maanrakennus: {
    title: 'Maanrakennus, kaivinkone- ja nosturityöt',
    breadcrumb: 'Maanrakennus ja nosturityöt',
    description:
      'Kaivinkone-, pyöräkuormaaja- ja tiehöylätyöt, nosturiautot, koneiden lavettisiirrot ja traktorityöt Joensuusta. Kysy tarjous: 0500 182 281.',
  },
  talvi: {
    title: 'Talvikunnossapito, turve- ja hakekuljetukset',
    breadcrumb: 'Talvikunnossapito',
    description:
      'Tienhoito, auraus, hiekoitus ja tiehöylätyöt sekä turpeen ja metsähakkeen kuljetukset. Manijahti Oy:n talvikalusto Joensuusta.',
  },
}

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: s.route,
  path: s.path,
  title: meta[s.id].title,
  breadcrumbLabel: meta[s.id].breadcrumb,
  description: meta[s.id].description,
  jsonLd: ({ url, siteUrl }) => [
    serviceJsonLd({ name: s.title, description: meta[s.id].description, url, siteUrl, areaServed: area }),
    faqJsonLd(serviceFaq[s.id]),
  ],
}))

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Kuljetukset, murske ja koneurakointi Joensuusta',
    description:
      'Asfaltti- ja maansiirtokuljetukset, CE-merkitty kalliomurske, maanrakennus- ja nosturityöt sekä talvikunnossapito. Manijahti Oy, Joensuu – vuodesta 2004.',
    nav: { label: 'Etusivu', order: 0 },
  },
  {
    id: 'services',
    path: '/palvelut',
    title: 'Palvelut: kuljetukset, murske ja konetyöt',
    description:
      'Asfalttikuljetukset, sora ja kalliomurske, maanrakennus- ja nosturityöt sekä talvikunnossapito – Manijahdin kalusto Joensuusta koko Suomeen.',
    nav: { label: 'Palvelut', order: 10 },
    jsonLd: () => [faqJsonLd(servicesFaq)],
  },
  ...serviceRoutes,
  {
    id: 'fleet',
    path: '/kalusto',
    title: 'Kalusto: kuorma-autot, työkoneet ja lavetit',
    description:
      'Manijahdin kalusto: kuorma-autoja asfaltti- ja maansiirtoajoihin, pyöräkuormaajat, kaivinkoneet, tiehöylä, lavetit, nosturiautot ja traktorin lisälaitteet.',
    nav: { label: 'Kalusto', order: 20 },
  },
  {
    id: 'company',
    path: '/yritys',
    title: 'Yritys: joensuulainen kuljetusliike vuodesta 2004',
    description:
      'Manijahti Oy on Jussi Tahvanaisen joensuulainen kuljetus- ja maanrakennusyritys, perustettu keväällä 2004. Asiakkaina urakoitsijat, kunnat ja yksityiset.',
    nav: { label: 'Yritys', order: 30 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja tarjouspyyntö',
    description:
      'Soita Jussille 0500 182 281 tai jätä tarjouspyyntö kuljetuksesta, murskeesta tai konetyöstä. Manijahti Oy, Koposenniemenkuja 2, 82220 Niittylahti (Joensuu).',
    nav: { label: 'Yhteystiedot', order: 40 },
    sections: [{ id: 'lomake', label: 'Tarjouspyyntö' }],
    jsonLd: () => [faqJsonLd(contactFaq)],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    translationKey: 'privacy',
    title: 'Tietosuojaseloste',
    description: 'Miten Manijahti Oy:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita Jussille 0500 182 281.',
  },
]

export const routes = defineRoutes(routeList, site)
