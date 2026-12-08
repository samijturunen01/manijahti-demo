/**
 * Manijahti Oy – customer-specific checks: conversion paths and verified facts, the hero convoy
 * (photos fully visible), the signature moment, the service selector (equal height, hover preview),
 * the contact page order and preselection, the demo form, the gallery and no links to the old site.
 */
import { expect, test, type Page } from '@playwright/test'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { ready, trackErrors, url } from '../starter/helpers'

const TEL = 'tel:+358500182281'

test('home: H1, the call and the quote CTA are in the first screen; facts are the verified ones', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('h1')).toContainText('Kuorma-autot ja koneet työmaallesi')
  await expect(page.locator('h1')).toBeInViewport()
  const hero = page.locator('section[aria-labelledby="hero-title"]')
  await expect(hero.locator(`a[href="${TEL}"]`)).toBeInViewport()
  await expect(hero.locator('a[href$="yhteystiedot#lomake"]')).toBeInViewport()
  await expect(page.locator('footer a[href="mailto:tahvanainen@manijahti.fi"]')).toHaveCount(1)
  await expect(page.locator('footer')).toContainText('1892792-0')
  expect(errors).toEqual([])
})

async function heroBoxes(page: Page) {
  return page.evaluate(() => {
    const frames = [...document.querySelectorAll<HTMLElement>('[data-convoy-frame]')].filter((f) => getComputedStyle(f).display !== 'none')
    const rects = frames.map((f) => f.getBoundingClientRect())
    const header = document.querySelector('header')!.getBoundingClientRect()
    const logo = document.querySelector('header [data-home-link] img')!.getBoundingClientRect()
    const bars = [...document.querySelectorAll<HTMLElement>('div.fixed')].filter((d) => getComputedStyle(d).display !== 'none')
    const barTop = bars.length ? Math.min(...bars.map((b) => b.getBoundingClientRect().top)) : window.innerHeight
    return {
      count: frames.length,
      top: Math.min(...rects.map((r) => r.top)),
      bottom: Math.max(...rects.map((r) => r.bottom)),
      left: Math.min(...rects.map((r) => r.left)),
      right: Math.max(...rects.map((r) => r.right)),
      header,
      logo,
      barTop,
      vw: document.documentElement.clientWidth,
    }
  })
}

for (const [w, h] of [
  [1366, 768],
  [1280, 720],
  [390, 844],
  [360, 740],
] as const) {
  test(`hero ${w}×${h}: the convoy photos are fully visible without scrolling`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url('/'))
    await ready(page)
    const b = await heroBoxes(page)
    expect(b.count).toBeGreaterThanOrEqual(3)
    expect(b.top).toBeGreaterThanOrEqual(b.header.bottom - 1)
    expect(b.bottom).toBeLessThanOrEqual(b.barTop + 1)
    expect(b.left).toBeGreaterThanOrEqual(0)
    expect(b.right).toBeLessThanOrEqual(b.vw)
  })
}

for (const [w, h] of [
  [1920, 1080],
  [1536, 864],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [390, 844],
  [360, 740],
] as const) {
  test(`header ${w}×${h}: the logo is fully visible inside the header`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url('/'))
    await ready(page)
    const b = await heroBoxes(page)
    expect(b.logo.width).toBeGreaterThan(90)
    expect(b.logo.left).toBeGreaterThanOrEqual(8)
    expect(b.logo.top).toBeGreaterThanOrEqual(b.header.top + 8)
    expect(b.logo.bottom).toBeLessThanOrEqual(b.header.bottom - 8)
  })
}

test('signature moment never hides the H1/CTA, ends itself and does not replay internally', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator(`#main a[href="${TEL}"]`).first()).toBeVisible()
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
  await page.locator('#main a[href$="/palvelut"]').first().click()
  await expect(page).toHaveURL(/\/palvelut$/)
  await page.locator('[data-home-link]').first().click()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/)
})

test('service selector: every option keeps the same height (click and keyboard)', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  const below = page.locator('#kalusto-otsikko')
  await tabs.first().scrollIntoViewIfNeeded()
  const y0 = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const n = await tabs.count()
  expect(n).toBe(4)
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
  }
  await tabs.nth(n - 1).focus()
  await page.keyboard.press('Home')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
})

test('service selector: mouse hover previews without selecting and returns on leave', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse hover only')
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  await tabs.first().scrollIntoViewIfNeeded()
  await tabs.nth(2).hover()
  await expect(page.locator('[data-service-panel="maanrakennus"]')).toBeVisible()
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-service-panel="maanrakennus"] h3').hover()
  await expect(page.locator('[data-service-panel="maanrakennus"]')).toBeVisible()
  await page.mouse.move(5, 5)
  await expect(page.locator('[data-service-panel="asfaltti"]')).toBeVisible()
  await expect(page.locator('[data-service-panel="maanrakennus"]')).toBeHidden()
})

test('reviews show the true Google rating, the source and a link to all reviews', async ({ page }) => {
  await page.goto(url('/'))
  const section = page.locator('section[aria-labelledby="luotto-otsikko"]')
  await expect(section.getByText('3 arvostelua')).toBeVisible()
  await expect(section.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista')).toBeVisible()
  await expect(section.locator('a[href*="placeid=ChIJC9W6a-iOm0YRe6CZC9FKUmA"]')).toBeVisible()
})

test('contact page: the inquiry form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const order = await page.evaluate(() => [...document.querySelectorAll('#main > section')].map((s) => s.id || s.getAttribute('aria-labelledby') || ''))
  expect(order[0]).toBe('page-title')
  expect(order[1]).toBe('lomake')
})

test('service page CTA preselects the service in the form', async ({ page }) => {
  await page.goto(url('/palvelut/sora-ja-murske'))
  await ready(page)
  await page.locator('section[aria-labelledby="page-title"] a[href*="palvelu=murske"]').click()
  await expect(page).toHaveURL(/yhteystiedot\?palvelu=murske#lomake$/)
  await expect(page.locator('form[data-form="contact"] select')).toHaveValue('murske')
  await expect(page.getByLabel('Materiaali ja arvioitu määrä')).toBeVisible()
})

test('inquiry form: validation keeps input, demo submission sends nothing and says so', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin) requests.push(r.url())
  })
  const form = page.locator('form[data-form="contact"]')
  await form.getByLabel('Työmaan tai toimituksen osoite').fill('Rantakatu 1, Joensuu')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-error-summary]')).toBeVisible()
  await expect(form.getByLabel('Työmaan tai toimituksen osoite')).toHaveValue('Rantakatu 1, Joensuu')
  await form.locator('select').selectOption('maansiirto')
  await form.locator('label', { hasText: 'Yksityinen' }).click()
  await form.getByLabel('Nimi').fill('Testi Asiakas')
  await form.getByLabel('Puhelinnumero').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('fleet gallery opens a photo in the viewer and closes with Escape', async ({ page }) => {
  await page.goto(url('/kalusto'))
  await ready(page)
  await page.locator('[data-gallery] button').nth(1).click()
  const dialog = page.locator('dialog.lightbox')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.locator('figcaption')).toContainText('3 /')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('no link, image or file reference points to the old website', () => {
  const dist = path.resolve('dist')
  const files: string[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(html|js|css|json|xml|txt|svg)$/.test(f)) files.push(p)
    }
  }
  walk(dist)
  // The e-mail address keeps the company's domain; any web address on it would be the old site.
  for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toMatch(/(https?:\/\/|\bwww\.)(www\.)?manijahti\.fi/)
})
