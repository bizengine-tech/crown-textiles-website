export const siteConfig = {
  name: 'Crown Textiles',
  instagram: 'https://www.instagram.com/crown_textiles1/',
  instagramHandle: '@crown_textiles1',
  logo: '/images/crown-logo.png',
  footerLogo: '/images/footer-logo.png',
  phone: '7248-775-846',
  phoneHref: 'tel:+917248775846',
  // Add verified details here when available. WhatsApp must include the country code, digits only.
  whatsapp: '917248775846',
  email: '',
  address: '338, Prahlad Nagar, Meerut City - 250002, Uttar Pradesh, India',
}

export function enquiryLink(product?: string, code?: string) {
  if (!siteConfig.whatsapp) return siteConfig.instagram
  const productName = product?.replace(/[.!?]+$/, '')
  const message = product
    ? `Hello Crown Textiles!\n\nI am interested in your ${productName}.${code ? `\n\nProduct Code: ${code}` : ''}\n\nPlease share the price, available colours and further details.\n\nThank you!`
    : 'Hello Crown Textiles! I would like to know more about your collections. Thank you!'
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
}

export const enquiryLabel = siteConfig.whatsapp ? 'Enquire on WhatsApp' : 'Enquire on Instagram'
