// Internal inline links for the two text sections on IT support sub-pages
// ("In Plain Terms" and "Before You Decide"). Each entry turns an EXISTING
// phrase in that section's copy into a link; the wording itself never
// changes. `text` must appear exactly (case-sensitive) in the section, or
// the build fails, so copy edits cannot silently break a link.
//
// Rules: 3-5 links per section, never to the page itself, only to real
// (non-redirect) pages.

export interface InlineLink {
  text: string;
  href: string;
}

export interface ITServiceInlineLinks {
  overview: InlineLink[];
  guidance: InlineLink[];
}

const it = (slug: string) => `/it-support/${slug}`;

export const itSupportInlineLinks: Record<string, ITServiceInlineLinks> = {
  'remote-it-support': {
    overview: [
      { text: 'laptop that has stopped syncing', href: it('laptop-support') },
      { text: 'failed hardware', href: it('hardware-repair-services') },
      { text: 'damaged cabling', href: it('network-troubleshooting') },
      { text: 'on-site visits', href: it('onsite-it-support') },
    ],
    guidance: [
      { text: 'cloud applications', href: it('microsoft-365-support') },
      { text: 'email issues', href: it('email-support') },
      { text: 'slow devices', href: it('it-troubleshooting') },
      { text: 'onsite support', href: it('onsite-it-support') },
    ],
  },

  'onsite-it-support': {
    overview: [
      { text: 'loose network cable', href: it('network-troubleshooting') },
      { text: 'new printer that needs fitting', href: it('printer-support-services') },
      { text: 'set up workstations', href: it('office-it-setup') },
      { text: 'equipment in your comms room', href: it('it-infrastructure-support') },
      { text: 'devices close to the end of their life', href: '/services/it-asset-disposition-services' },
    ],
    guidance: [
      { text: 'new equipment to install', href: it('hardware-installation-services') },
      { text: 'comms room checks', href: it('it-infrastructure-support') },
      { text: 'regular planned visits', href: it('proactive-it-maintenance') },
      { text: 'remote support', href: it('remote-it-support') },
    ],
  },

  'technical-support': {
    overview: [
      { text: 'network fault', href: it('network-troubleshooting') },
      { text: 'ageing hard drive', href: it('hardware-repair-services') },
      { text: 'operating systems', href: it('operating-system-support') },
      { text: 'a lasting fix', href: it('it-troubleshooting') },
    ],
    guidance: [
      { text: 'dedicated IT team', href: it('it-amc-services') },
      { text: 'email', href: it('email-support') },
      { text: 'Microsoft 365 support', href: it('microsoft-365-support') },
      { text: 'A short conversation', href: '/contact' },
    ],
  },

  'it-troubleshooting': {
    overview: [
      { text: 'system logs', href: it('it-monitoring') },
      { text: 'conflicting software', href: it('software-installation') },
      { text: 'failing memory or storage', href: it('hardware-repair-services') },
      { text: 'repairing or replacing', href: it('it-equipment-procurement') },
    ],
    guidance: [
      { text: 'error screens', href: it('operating-system-support') },
      { text: 'a device that is slower than it should be', href: it('laptop-support') },
      { text: 'repair or replace', href: it('hardware-repair-services') },
    ],
  },

  'office-it-setup': {
    overview: [
      { text: 'Wi-Fi', href: it('wifi-support') },
      { text: 'printers', href: it('printer-support-services') },
      { text: 'how the network will be laid out', href: it('lan-wan-support') },
      { text: 'meeting room technology', href: it('hardware-installation-services') },
    ],
    guidance: [
      { text: 'moving into new premises', href: '/services/business-relocations-services' },
      { text: 'network points', href: it('lan-wan-support') },
      { text: 'list of the equipment you already have', href: '/services/it-asset-tracking-services' },
      { text: 'our relocation service', href: '/services/it-relocations-specialist-services' },
    ],
  },

  'it-infrastructure-support': {
    overview: [
      { text: 'switches', href: it('lan-wan-support') },
      { text: 'faults are easier to trace', href: it('network-troubleshooting') },
      { text: 'unexpected outage', href: it('it-monitoring') },
      { text: 'upgrade or expansion', href: it('it-equipment-procurement') },
    ],
    guidance: [
      { text: 'network equipment', href: it('lan-wan-support') },
      { text: 'a review', href: '/contact' },
      { text: 'IT monitoring', href: it('it-monitoring') },
      { text: 'proactive maintenance', href: it('proactive-it-maintenance') },
    ],
  },

  'printer-support-services': {
    overview: [
      { text: 'vanish from the network', href: it('network-troubleshooting') },
      { text: 'missing drivers', href: it('software-installation') },
      { text: 'wirelessly', href: it('wifi-support') },
      { text: 'add or replace devices', href: '/collection/printer-copier-collection' },
    ],
    guidance: [
      { text: 'laptops', href: it('laptop-support') },
      { text: 'adding new devices', href: it('it-equipment-procurement') },
      { text: 'hardware installation service', href: it('hardware-installation-services') },
    ],
  },

  'laptop-support': {
    overview: [
      { text: 'software installation', href: it('software-installation') },
      { text: 'system updates', href: it('patch-management') },
      { text: 'repair or replacement', href: it('hardware-repair-services') },
      { text: 'new starters', href: it('it-equipment-procurement') },
    ],
    guidance: [
      { text: 'from home', href: it('remote-it-support') },
      { text: 'keeping devices consistent', href: it('software-installation') },
      { text: 'hardware repair service', href: it('hardware-repair-services') },
      { text: 'plan replacements', href: '/collection/laptop-collection' },
    ],
  },

  'hardware-repair-services': {
    overview: [
      { text: 'cracked screen', href: it('laptop-support') },
      { text: 'cost of replacement', href: it('it-equipment-procurement') },
      { text: 'component-level work', href: it('it-troubleshooting') },
      { text: 'out of the waste stream', href: '/services/remarketing-recycling-services' },
    ],
    guidance: [
      { text: 'overheating', href: it('proactive-it-maintenance') },
      { text: 'procurement service', href: it('it-equipment-procurement') },
      { text: 'securely wiped', href: '/services/secure-it-disposal-services' },
      { text: 'reused or recycled through Techsteps', href: '/services/remarketing-recycling-services' },
    ],
  },

  'hardware-installation-services': {
    overview: [
      { text: 'overheating', href: it('it-infrastructure-support') },
      { text: 'network switches', href: it('lan-wan-support') },
      { text: 'workstations', href: it('office-it-setup') },
      { text: 'future maintenance', href: it('proactive-it-maintenance') },
    ],
    guidance: [
      { text: 'meeting room technology', href: it('office-it-setup') },
      { text: 'existing systems', href: it('it-infrastructure-support') },
      { text: 'replacing equipment', href: '/services/it-asset-disposition-services' },
      { text: 'procurement service', href: it('it-equipment-procurement') },
    ],
  },

  'it-equipment-procurement': {
    overview: [
      { text: 'laptops', href: it('laptop-support') },
      { text: 'network equipment', href: it('lan-wan-support') },
      { text: 'support the equipment', href: it('technical-support') },
      { text: 'securely wiped', href: '/services/it-asset-disposition-services' },
      { text: 'reused or recycled', href: '/services/remarketing-recycling-services' },
    ],
    guidance: [
      { text: 'hardware refresh', href: it('hardware-installation-services') },
      { text: 'new starters', href: it('software-installation') },
      { text: 'secure data wiping', href: '/services/secure-it-disposal-services' },
      { text: 'responsible reuse or recycling', href: '/sustainability' },
    ],
  },

  'software-installation': {
    overview: [
      { text: 'security gaps', href: it('patch-management') },
      { text: 'every device', href: it('laptop-support') },
      { text: 'roll out new tools', href: it('microsoft-365-support') },
      { text: 'licence management', href: '/services/it-asset-tracking-services' },
    ],
    guidance: [
      { text: 'onboarding staff', href: it('office-it-setup') },
      { text: 'how licences are bought', href: it('it-equipment-procurement') },
      { text: 'operating system upgrade', href: it('operating-system-support') },
    ],
  },

  'operating-system-support': {
    overview: [
      { text: 'applications suffer', href: it('software-installation') },
      { text: 'security risks grow', href: it('patch-management') },
      { text: 'hardware', href: it('it-equipment-procurement') },
      { text: 'repair or restore it', href: it('it-troubleshooting') },
    ],
    guidance: [
      { text: 'end of vendor support', href: it('it-equipment-procurement') },
      { text: 'Software installation', href: it('software-installation') },
      { text: 'patch management', href: it('patch-management') },
    ],
  },

  'microsoft-365-support': {
    overview: [
      { text: 'device management', href: it('laptop-support') },
      { text: 'Exchange Online mailboxes', href: it('email-support') },
      { text: 'adding and removing users', href: it('technical-support') },
      { text: 'organising shared files', href: '/services/document-management-services' },
    ],
    guidance: [
      { text: 'Outlook', href: it('email-support') },
      { text: 'how your teams share files', href: '/services/document-management-services' },
      { text: 'security requirements', href: it('router-firewall-support') },
    ],
  },

  'email-support': {
    overview: [
      { text: 'phishing', href: it('router-firewall-support') },
      { text: 'modern cloud email', href: it('microsoft-365-support') },
      { text: 'mobile devices', href: it('laptop-support') },
    ],
    guidance: [
      { text: 'syncing to phones', href: it('laptop-support') },
      { text: 'phishing emails', href: it('router-firewall-support') },
      { text: 'Microsoft 365 service', href: it('microsoft-365-support') },
    ],
  },

  'network-troubleshooting': {
    overview: [
      { text: 'cloud applications', href: it('microsoft-365-support') },
      { text: 'switches', href: it('lan-wan-support') },
      { text: 'firewalls', href: it('router-firewall-support') },
      { text: 'plan improvements', href: it('it-infrastructure-support') },
    ],
    guidance: [
      { text: 'connections drop', href: it('wifi-support') },
      { text: 'LAN and WAN support', href: it('lan-wan-support') },
      { text: 'IT monitoring', href: it('it-monitoring') },
    ],
  },

  'wifi-support': {
    overview: [
      { text: 'meeting rooms', href: it('office-it-setup') },
      { text: 'add access points', href: it('hardware-installation-services') },
      { text: 'secure the network', href: it('router-firewall-support') },
      { text: 'laptops', href: it('laptop-support') },
    ],
    guidance: [
      { text: 'move premises', href: '/services/business-relocations-services' },
      { text: 'change your office layout', href: it('office-it-setup') },
      { text: 'LAN and WAN support', href: it('lan-wan-support') },
    ],
  },

  'router-firewall-support': {
    overview: [
      { text: 'slow everyone down', href: it('network-troubleshooting') },
      { text: 'secure remote access', href: it('remote-it-support') },
      { text: 'backup internet connections', href: it('lan-wan-support') },
      { text: 'firmware up to date', href: it('patch-management') },
    ],
    guidance: [
      { text: 'staff working away from the office', href: it('remote-it-support') },
      { text: 'Patch management', href: it('patch-management') },
      { text: 'IT monitoring', href: it('it-monitoring') },
    ],
  },

  'lan-wan-support': {
    overview: [
      { text: 'cloud services', href: it('microsoft-365-support') },
      { text: 'managed switches', href: it('hardware-installation-services') },
      { text: 'improves both security and performance', href: it('router-firewall-support') },
      { text: 'add sites, staff or services', href: it('office-it-setup') },
    ],
    guidance: [
      { text: 'guests', href: it('wifi-support') },
      { text: 'internet links', href: it('router-firewall-support') },
      { text: 'Network troubleshooting', href: it('network-troubleshooting') },
    ],
  },

  'proactive-it-maintenance': {
    overview: [
      { text: 'a disk starting to fail', href: it('hardware-repair-services') },
      { text: 'updates left uninstalled', href: it('patch-management') },
      { text: 'security settings', href: it('router-firewall-support') },
      { text: 'plan upgrades', href: it('it-equipment-procurement') },
    ],
    guidance: [
      { text: 'IT monitoring', href: it('it-monitoring') },
      { text: 'patch management', href: it('patch-management') },
      { text: 'annual maintenance contract', href: it('it-amc-services') },
    ],
  },

  'it-monitoring': {
    overview: [
      { text: 'a server runs out of space', href: it('it-infrastructure-support') },
      { text: 'networks', href: it('lan-wan-support') },
      { text: 'unusual activity', href: it('router-firewall-support') },
      { text: 'systems need upgrading', href: it('it-equipment-procurement') },
    ],
    guidance: [
      { text: 'network equipment', href: it('lan-wan-support') },
      { text: 'storage filling up', href: it('it-infrastructure-support') },
      { text: 'Proactive maintenance', href: it('proactive-it-maintenance') },
    ],
  },

  'patch-management': {
    overview: [
      { text: 'security gaps', href: it('router-firewall-support') },
      { text: 'break applications', href: it('software-installation') },
      { text: 'which devices are up to date', href: it('it-monitoring') },
    ],
    guidance: [
      { text: 'keep systems secure', href: it('router-firewall-support') },
      { text: 'applications your business depends on', href: it('software-installation') },
      { text: 'Operating system support', href: it('operating-system-support') },
    ],
  },

  'it-amc-services': {
    overview: [
      { text: 'IT help one job at a time', href: it('technical-support') },
      { text: 'remote helpdesk support', href: it('remote-it-support') },
      { text: 'planned onsite maintenance', href: it('onsite-it-support') },
      { text: 'regular reviews of your IT', href: it('proactive-it-maintenance') },
    ],
    guidance: [
      { text: 'maintenance', href: it('proactive-it-maintenance') },
      { text: 'remote and onsite support', href: it('remote-it-support') },
      { text: 'monitoring', href: it('it-monitoring') },
      { text: 'A conversation', href: '/contact' },
    ],
  },
};

export function getITServiceInlineLinks(slug: string): ITServiceInlineLinks | undefined {
  return itSupportInlineLinks[slug];
}
