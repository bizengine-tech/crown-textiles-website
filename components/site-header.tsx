
'use client'

import { useState } from 'react'
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
} from 'lucide-react'

import { InstagramIcon } from '@/components/instagram-icon'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

import {
  enquiryLabel,
  enquiryLink,
  siteConfig,
} from '@/data/site-config'

const links = [
  ['Home', '/'],
  ['Collections', '/#collections'],
  ['About Us', '/about'],
  ['Contact', '/#contact'],
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">

      {/* Premium Top Information Bar */}
      <div className="announcement">

        <a href={siteConfig.phoneHref} className="announcement-item">
          <Phone size={13} />
          <span>+91 {siteConfig.phone}</span>
        </a>

        <span className="announcement-divider">✦</span>

        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noreferrer"
          className="announcement-item"
        >
          <InstagramIcon size={14} />
          <span>{siteConfig.instagramHandle}</span>
        </a>

        <span className="announcement-divider">✦</span>

        <span className="announcement-item">
          Fabric Manufacturing · Supplying Across India
        </span>

      </div>

      {/* Main Navigation */}
      <div className="nav-wrap">

        {/* Brand Logo */}
        <a
          className="wordmark"
          href="/"
          aria-label="Crown Textiles home"
        >
          <img
            className="brand-logo"
            src={siteConfig.logo}
            alt="Crown Textiles"
            width="82"
            height="82"
          />
          <span className="mobile-wordmark">Crown Textiles</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        {/* Navigation Actions */}
        <div className="nav-actions">
          <a
            className={siteConfig.whatsapp ? 'nav-enquiry whatsapp-button' : 'nav-enquiry'}
            href={enquiryLink()}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.whatsapp ? <WhatsAppIcon size={16} /> : <InstagramIcon size={16} />}
            {enquiryLabel}
            <ArrowUpRight size={15} />
          </a>

        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            className={siteConfig.whatsapp ? 'mobile-enquiry whatsapp-button' : 'mobile-enquiry'}
            href={enquiryLink()}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.whatsapp ? <WhatsAppIcon size={17} /> : <InstagramIcon size={17} />}
            {enquiryLabel} <ArrowUpRight size={15} />
          </a>
        </nav>
      )}

    </header>
  )
}
