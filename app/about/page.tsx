import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { enquiryLabel, enquiryLink, siteConfig } from '@/data/site-config'

export const metadata: Metadata = {
  title: 'About Us | Crown Textiles',
  description: 'Learn about Crown Textiles, a fabric manufacturer supplying cotton, linen and more across India.',
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="about-page">
        <section className="about-section about-page-story">
          <div className="about-image">
            <Image
              src="/images/sage-fabric-folds.png"
              alt="Carefully folded fabrics in a range of soft shades"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <span>CROWN TEXTILES · SUPPLYING ACROSS INDIA</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span>✦</span> THE CROWN STORY</p>
            <h1>Woven with care,<br /><em>made for possibility.</em></h1>
            <div className="gold-line" />
            <p>
              Crown Textiles is a fabric manufacturer supplying across India. Our range includes
              cotton khadi, cotton linen, cotton flex, DTRT cotton, and fabrics for suiting and shirting.
            </p>
            <p>
              From a single fabric enquiry to bulk orders and custom design discussions, we are
              here to help you find the right material for your next idea.
            </p>
            <a className="text-link" href="/#collections">EXPLORE OUR COLLECTIONS <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="section about-details-section">
          <div className="center-heading">
            <p className="eyebrow"><span>✦</span> WHAT WE DO <span>✦</span></p>
            <h2>Fabric for <em>Every Vision</em></h2>
            <p>Explore our range and speak with us about the details that matter to your project.</p>
          </div>
          <div className="about-details-grid">
            <article>
              <span>01</span>
              <h2>A considered range</h2>
              <p>Discover cotton, khadi, linen, flex, DTRT cotton and suiting and shirting fabrics.</p>
            </article>
            <article>
              <span>02</span>
              <h2>Made for your needs</h2>
              <p>Ask us about fabric details, available shades, widths and order requirements.</p>
            </article>
            <article>
              <span>03</span>
              <h2>Here to help</h2>
              <p>Connect with Crown Textiles for bulk orders and custom design enquiries.</p>
            </article>
          </div>
        </section>

        <section className="about-contact">
          <p className="eyebrow"><span>✦</span> START A CONVERSATION</p>
          <h2>Let&apos;s make <em>something beautiful.</em></h2>
          <p>Tell us what you are looking for and our team will be happy to help.</p>
          <a
            className={siteConfig.whatsapp ? 'button whatsapp-button' : 'button button-outline'}
            href={enquiryLink()}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.whatsapp ? <WhatsAppIcon size={18} /> : <InstagramIcon size={17} />}
            {enquiryLabel}
            <ArrowUpRight size={16} />
          </a>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
