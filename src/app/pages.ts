/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { FleetPage } from '../pages/Fleet'
import { HomePage } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { PrivacyPage } from '../pages/Privacy'
import { AsphaltPage, EarthworksPage, GravelPage, WinterPage } from '../pages/ServiceDetail'
import { ServicesPage } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound

export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  'service-asfaltti': AsphaltPage,
  'service-murske': GravelPage,
  'service-maanrakennus': EarthworksPage,
  'service-talvi': WinterPage,
  fleet: FleetPage,
  company: CompanyPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
