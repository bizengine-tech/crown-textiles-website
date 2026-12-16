import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { enquiryLabel, enquiryLink, siteConfig } from '@/data/site-config'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <a className="footer-brand" href="/">
            <img className="footer-logo" src={siteConfig.footerLogo} alt="Crown Textiles logo" width="72" height="72" />
            <span className="footer-brand-name">CROWN<small>TEXTILES</small></span>
          </a>
          <p>Not just fabrics, we deliver trust.</p>
          <p>Fabric manufacturing and supply across India.</p>
        </div>
        <div>
          <h3>EXPLORE</h3>
          <a href="/">Home</a>
          <a href="/#collections">Collections</a>
          <a href="/about">About Us</a>
          <a href="/#contact">Contact</a>
        </div>
        <div>
          <h3>GET IN TOUCH</h3>
          <p>Contact us for fabric, bulk order and custom design enquiries.</p>
          <a href={siteConfig.phoneHref}>Call: {siteConfig.phone}</a>
          <a className="footer-contact-social" href={siteConfig.instagram} target="_blank" rel="noreferrer">
            <InstagramIcon size={16} /> {siteConfig.instagramHandle} <ArrowUpRight size={14} />
          </a>
          {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          {siteConfig.address && <p>{siteConfig.address}</p>}
        </div>
        <div>
          <h3>FOLLOW ALONG</h3>
          <a className="footer-social-link footer-instagram-link" href={siteConfig.instagram} target="_blank" rel="noreferrer">
            <InstagramIcon size={18} />
            <span>Instagram</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            className={siteConfig.whatsapp ? 'footer-social-link footer-whatsapp whatsapp-button' : 'footer-social-link footer-whatsapp'}
            href={enquiryLink()}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.whatsapp ? <WhatsAppIcon size={17} /> : <InstagramIcon size={17} />}
            <span>{siteConfig.whatsapp ? 'WhatsApp' : enquiryLabel}</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CROWN TEXTILES. ALL RIGHTS RESERVED.</span>
        <a href="/">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
