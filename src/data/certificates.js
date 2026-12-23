import discovered from 'virtual:certificates'

// Certificate files in public/certs are discovered automatically — just drop a
// PDF (and optionally a preview image at public/certs/thumbs/<name>.webp) there.
// Add an entry below, keyed by PDF filename, to give a certificate a friendly
// title, issuer, dates and scope. Certificates without an entry still appear,
// using their filename as the title.
export const certificateDetails = {
  'Joyscle.pdf': {
    order: 1,
    title: 'NIMASA Shipping Company Registration Licence',
    issuer: 'Nigerian Maritime Administration and Safety Agency (NIMASA)',
    shortIssuer: 'NIMASA',
    category: 'Maritime Licence',
    reference: 'SC261200',
    issued: '15 September 2026',
    expires: '14 September 2027',
    expiresISO: '2027-09-14',
    summary:
      'Certifies the registration of Joyscle Services Nigeria Limited as a shipping company in accordance with the Nigerian Maritime Administration and Safety Agency Act 2007.',
    scope: ['Shipping Company Registration'],
  },
  'ncdmb_registration.pdf': {
    order: 2,
    title: 'NOGIC JQS Registration Certificate',
    issuer: 'Nigerian Content Development and Monitoring Board (NCDMB)',
    shortIssuer: 'NCDMB',
    category: 'Nigerian Content Registration',
    reference: 'NIGCJQS/2026/N/27069',
    issued: '12 November 2026',
    expires: '11 November 2027',
    expiresISO: '2027-11-11',
    summary:
      'Registers Joyscle Services Nigeria Limited on the NOGIC JQS platform as a service company in the oil and gas industry.',
    scope: ['Offshore Pipeline Laying', 'Haulage'],
  },
  'nuprc.pdf': {
    order: 3,
    title: 'Permit to Operate as an Oil Industry Service Company — Specialized Category',
    issuer: 'Nigerian Upstream Petroleum Regulatory Commission (NUPRC)',
    shortIssuer: 'NUPRC',
    category: 'Oil Industry Service Permit',
    reference: 'NUPRC/OGISP/26/3607612/R489659',
    issued: '9 July 2026',
    expires: '9 July 2027',
    expiresISO: '2027-07-09',
    summary:
      'Authorises Joyscle Services Nigeria Limited to render offshore pipeline laying services to the oil industry under the Specialized Category.',
    scope: ['Offshore Pipeline Laying', 'Laying of oil and gas pipeline', 'Pipeline Fabrication/Construction'],
  },
  'nuprc2.pdf': {
    order: 4,
    title: 'Permit to Operate as an Oil Industry Service Company — Major Category',
    issuer: 'Nigerian Upstream Petroleum Regulatory Commission (NUPRC)',
    shortIssuer: 'NUPRC',
    category: 'Oil Industry Service Permit',
    reference: 'NUPRC/OGISP/26/8095742/N506400',
    issued: '5 October 2026',
    expires: '5 October 2027',
    expiresISO: '2027-10-05',
    summary:
      'Authorises Joyscle Services Nigeria Limited to render haulage services to the oil industry under the Major Category.',
    scope: ['Haulage', 'Goods/Materials Road Haulage'],
  },
}

function humanize(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export const certificates = discovered
  .map((item) => {
    const details = certificateDetails[item.file] || {}
    return {
      id: item.name,
      file: item.file,
      url: item.url,
      thumbnail: item.thumbnail,
      title: details.title || humanize(item.name),
      issuer: details.issuer || '',
      shortIssuer: details.shortIssuer || '',
      category: details.category || 'Certificate',
      reference: details.reference || '',
      issued: details.issued || '',
      expires: details.expires || '',
      expiresISO: details.expiresISO || '',
      summary: details.summary || '',
      scope: details.scope || [],
      order: details.order ?? 999,
    }
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
