// Editorial, text-led overview shown mid-page on each IT support sub-page
// (src/pages/it-support/[slug].astro), between the scenario cards and the
// service standards. Keyed by service slug.
//
// Keep this copy factual: describe what the service does and how it helps.
// Do not add certifications, response times, percentages or other figures
// here unless Techsteps has confirmed them.

export interface ITServiceOverview {
  eyebrow?: string;
  heading: string;
  /** Opening paragraph, shown slightly larger. */
  lead: string;
  paragraphs: string[];
  /** One-sentence summary, shown as a pull quote. */
  takeaway: string;
}

export const itSupportOverviews: Record<string, ITServiceOverview> = {
  'remote-it-support': {
    heading: 'Help that reaches your team without the wait',
    lead:
      'Most everyday IT problems do not need an engineer in the building. A locked account, an application that will not open or a laptop that has stopped syncing can usually be fixed in minutes once a technician can see the screen.',
    paragraphs: [
      'With remote support, your staff contact our team and, with their permission, a technician connects securely to the device. They can see exactly what the user sees, find the cause and put it right while the user watches, so nobody has to describe an error message over the phone.',
      'Because there is no travel involved, people get back to work sooner, and issues that would otherwise sit in a queue until a visit can be arranged are dealt with the same day. When a problem does turn out to be physical, such as failed hardware or damaged cabling, we tell you straight away and arrange the right next step.',
    ],
    takeaway: 'Remote support fixes the everyday problems quickly, so on-site visits are kept for the jobs that really need them.',
  },

  'onsite-it-support': {
    heading: 'When the problem needs someone in the room',
    lead:
      'Some faults cannot be solved over a remote connection. A workstation that will not power on, a loose network cable under a desk or a new printer that needs fitting all call for an engineer on site.',
    paragraphs: [
      'Our onsite engineers come prepared to inspect hardware, trace cabling, set up workstations and check the equipment in your comms room. They work around your team, explain what they have found in plain language and leave each fix tested before they go.',
      'Onsite visits also give us a chance to spot the small issues that tend to grow: overheating equipment, untidy cabling, devices close to the end of their life. We note these for you so you can plan ahead rather than react when something stops working.',
    ],
    takeaway: 'An engineer on site resolves the physical problems and helps you see what is coming next.',
  },

  'technical-support': {
    heading: 'One place to turn when technology gets in the way',
    lead:
      'Business IT rarely fails in tidy categories. A slow computer might be caused by software, a network fault or an ageing hard drive, and your staff should not have to work out which before asking for help.',
    paragraphs: [
      'Our technical support covers the full range of day-to-day problems: operating systems, applications, email, connectivity and configuration. Every request starts with understanding what the user is trying to do, then working back to the cause rather than simply treating the symptom.',
      'Each issue is logged, so patterns become visible over time. If the same problem keeps appearing across several users or devices, we can recommend a lasting fix instead of solving it again and again.',
    ],
    takeaway: 'Technical support gives your team a single, dependable route to help, whatever the problem turns out to be.',
  },

  'it-troubleshooting': {
    heading: 'Finding the cause, not just clearing the symptom',
    lead:
      'Restarting a device often makes a problem disappear for a while. When crashes, freezes or slowdowns keep coming back, something underneath still needs to be found and fixed.',
    paragraphs: [
      'Our troubleshooting follows a methodical process. We gather evidence from system logs, crash data and performance records, then rule out possible causes one by one, from faulty drivers and conflicting software to failing memory or storage.',
      'Once the cause is confirmed, we fix it, test the system under normal working conditions and record what was done. That record makes any future fault quicker to diagnose and helps you decide whether a device is worth repairing or replacing.',
    ],
    takeaway: 'Careful troubleshooting turns a recurring frustration into a problem that stays solved.',
  },

  'office-it-setup': {
    heading: 'Ready to work from the first morning',
    lead:
      'Moving into a new office, or reshaping the one you have, involves far more than unpacking computers. Networks, Wi-Fi, desks, meeting rooms and printers all need to work together before anyone can settle in.',
    paragraphs: [
      'We plan the setup with you before the day, covering where equipment will go, how the network will be laid out and what each team needs at their desk. On installation day our technicians connect workstations, monitors and docking stations, set up Wi-Fi and wired connections, and get meeting room technology working.',
      'Before we hand over, every desk and room is tested so staff can log in and start work without a stream of first-day support requests. You are left with a tidy, documented setup that is easy to support and expand.',
    ],
    takeaway: 'A well-planned office setup means your team spends day one working, not waiting for IT.',
  },

  'it-infrastructure-support': {
    heading: 'Looking after the equipment everything else depends on',
    lead:
      'Servers, switches, power supplies and cabling rarely get attention until something fails, yet every application and user in the business relies on them working quietly in the background.',
    paragraphs: [
      'Our infrastructure support covers the physical heart of your IT: comms cabinets, cabling, uninterruptible power supplies, airflow and the environmental conditions around your equipment. We check battery health, look for overheating risks and keep cabling organised so faults are easier to trace.',
      'Regular care like this reduces the chance of an unexpected outage and makes planned changes safer. When an upgrade or expansion is needed, you already have an accurate picture of what is installed and how it is connected.',
    ],
    takeaway: 'Well-maintained infrastructure keeps the whole business running and makes future changes simpler.',
  },

  'printer-support-services': {
    heading: 'Printing that simply works',
    lead:
      'Printers cause a surprising share of everyday IT frustration. Jobs stuck in the queue, devices that vanish from the network and missing drivers can hold up invoices, contracts and deliveries.',
    paragraphs: [
      'We install and configure printers so they are available to the right people, whether over the network, wirelessly or from mobile devices. When something goes wrong, we work through the driver, the connection and the device itself to find where the problem lies.',
      'We also look at how printing is set up across the office. Sensible defaults, clear device names and tidy print queues cut down on wasted paper and support calls, and make it easy to add or replace devices later.',
    ],
    takeaway: 'Reliable printing removes a small but constant source of disruption from the working day.',
  },

  'laptop-support': {
    heading: 'Keeping a mobile workforce productive',
    lead:
      'Laptops travel between home, office and client sites, and they take more knocks than any other business device. When one slows down or stops working, the person using it often cannot do their job at all.',
    paragraphs: [
      'Our laptop support covers troubleshooting, software installation, system updates, hardware upgrades and performance tuning. Many problems can be fixed remotely, and where a device needs hands-on attention we arrange repair or replacement with as little downtime as possible.',
      'We also help keep your laptop fleet consistent. Devices that share the same settings, software and update schedule are easier to secure and support, and new starters can be given a ready-to-use laptop on their first day.',
    ],
    takeaway: 'Dependable laptop support keeps people working wherever their day takes them.',
  },

  'hardware-repair-services': {
    heading: 'Repair first, replace only when it makes sense',
    lead:
      'A cracked screen, a failed keyboard or a laptop that will not charge does not always mean buying new. Many faults can be repaired properly at a fraction of the cost of replacement.',
    paragraphs: [
      'Our bench technicians examine each device to find the actual fault before recommending a fix. Repairs range from screens, keyboards and hinges to internal cleaning and component-level work, and every device is tested before it goes back to the user.',
      'If a repair would cost more than the device is worth, we tell you plainly. Extending the life of equipment that can be saved reduces your spending and keeps working hardware out of the waste stream.',
    ],
    takeaway: 'Honest diagnosis and careful repair get more working life from the equipment you already own.',
  },

  'hardware-installation-services': {
    heading: 'New equipment, installed properly the first time',
    lead:
      'New hardware only delivers value once it is fitted, connected and configured correctly. A rushed installation can leave behind cabling problems, overheating and faults that surface weeks later.',
    paragraphs: [
      'We plan each installation before work begins, confirming space, power, network connections and how the new equipment will work with what is already there. Our technicians then install servers, network switches and workstations with tidy, labelled cabling.',
      'Everything is tested before handover, and you receive a clear record of what was installed and where. That documentation makes future maintenance, troubleshooting and upgrades much more straightforward.',
    ],
    takeaway: 'Careful installation protects your investment and makes everything that follows easier.',
  },

  'it-equipment-procurement': {
    heading: 'Buying the right equipment, not just more of it',
    lead:
      'Choosing business hardware means balancing performance, compatibility, budget and how long each device needs to last. Getting it wrong can leave staff with equipment that does not suit their work.',
    paragraphs: [
      'We help you specify and source laptops, desktops, servers, network equipment, monitors and accessories that match how your teams actually work. Because we also support the equipment once it arrives, we look for devices that are reliable, easy to manage and consistent across the business.',
      'Procurement also connects to what happens at the end of a device\'s life. Retiring old equipment through Techsteps means it can be securely wiped and reused or recycled, which can help offset the cost of the new purchase.',
    ],
    takeaway: 'Thoughtful procurement gives your team the right tools and plans for their eventual replacement.',
  },

  'software-installation': {
    heading: 'Consistent software on every device',
    lead:
      'Installing applications one machine at a time is slow and leaves room for mistakes. Different versions and settings across the business quickly become a source of support calls and security gaps.',
    paragraphs: [
      'We package and deploy business applications so they install the same way on every device, often without the user needing to do anything. Settings, licences and prerequisites are handled as part of the deployment, so software works as soon as it arrives.',
      'This approach makes it simple to roll out new tools, update existing ones and remove software that is no longer needed. You keep a clear view of what is installed and where, which also helps with licence management.',
    ],
    takeaway: 'Managed software deployment saves time and keeps every device set up the same way.',
  },

  'operating-system-support': {
    heading: 'A secure, up-to-date foundation for every device',
    lead:
      'The operating system underpins everything your staff do on their devices. When it is out of date, misconfigured or unstable, applications suffer and security risks grow.',
    paragraphs: [
      'We support Windows, macOS and Linux systems, from day-to-day troubleshooting to planned upgrades. Before an upgrade, we check that hardware and business applications are compatible, then move user profiles and data across carefully so people can pick up where they left off.',
      'We also apply sensible security settings and keep systems consistent across the business. When a device does fail, we can repair or restore it while protecting the user\'s files.',
    ],
    takeaway: 'Well-managed operating systems keep devices stable, secure and ready for the applications you rely on.',
  },

  'microsoft-365-support': {
    heading: 'Getting the most from Microsoft 365',
    lead:
      'Microsoft 365 brings email, file storage, Teams and device management together, but its many settings can be hard to get right. Small configuration gaps can affect security, sharing and everyday collaboration.',
    paragraphs: [
      'We look after the core of your Microsoft 365 environment: Exchange Online mailboxes, SharePoint and OneDrive storage, Teams, user accounts and access permissions. That includes setting up multi-factor authentication and identity protection, so accounts stay secure without getting in people\'s way.',
      'We also handle the routine work that keeps the platform tidy, from adding and removing users to organising shared files and permissions. As your business changes, your Microsoft 365 setup changes with it.',
    ],
    takeaway: 'Well-run Microsoft 365 keeps your team connected, your data organised and your accounts protected.',
  },

  'email-support': {
    heading: 'Email your customers can rely on',
    lead:
      'Email is still how most businesses send quotes, invoices and important updates. When messages bounce, land in spam or stop syncing to phones, the impact is felt immediately.',
    paragraphs: [
      'We configure the records that prove your emails genuinely come from your business, including SPF, DKIM and DMARC, which helps messages reach inboxes rather than spam folders. We also set up filtering to reduce phishing and unwanted mail reaching your staff.',
      'When problems do occur, we trace where messages are failing and put them right. We can also move mailboxes from older systems to modern cloud email, set up consistent signatures and keep email working across Outlook, webmail and mobile devices.',
    ],
    takeaway: 'Properly configured email protects your reputation and keeps important messages flowing.',
  },

  'network-troubleshooting': {
    heading: 'Restoring a network people can depend on',
    lead:
      'A slow or unreliable network affects everyone at once. Calls drop, files take minutes to open and cloud applications time out, but the cause is not always obvious.',
    paragraphs: [
      'We investigate network problems methodically, checking connectivity, name resolution, routing and the configuration of routers, switches and firewalls. Where needed, we analyse network traffic to see exactly where delays or failures are happening.',
      'Once the fault is found and fixed, we explain what caused it and whether anything else on the network could cause similar trouble. That helps you prevent repeat problems and plan improvements with confidence.',
    ],
    takeaway: 'Systematic troubleshooting finds the real cause of network problems and keeps them from coming back.',
  },

  'wifi-support': {
    heading: 'Wireless coverage that reaches every desk',
    lead:
      'Staff expect Wi-Fi to work everywhere in the building, from meeting rooms to the far end of the office. Dead spots, dropped connections and slow speeds quickly become a daily irritation.',
    paragraphs: [
      'We assess wireless coverage across your premises to see where the signal is weak and why. Walls, interference from neighbouring networks and poorly placed access points are common causes, and each needs a different fix.',
      'We then adjust settings, reposition or add access points and secure the network so only the right people can use it. The result is consistent, reliable connectivity that supports laptops, phones and video calls throughout the working day.',
    ],
    takeaway: 'Well-planned Wi-Fi gives everyone a reliable connection, wherever they sit.',
  },

  'router-firewall-support': {
    heading: 'Protecting the front door of your network',
    lead:
      'Your router and firewall decide what traffic enters and leaves the business. If they are poorly configured or left unmanaged, they can slow everyone down or leave the network exposed.',
    paragraphs: [
      'We configure and maintain firewalls from the major vendors, setting clear rules for what is allowed in and out. That includes secure remote access for staff working away from the office, filtering of unwanted content and backup internet connections that take over if the main line fails.',
      'Firewalls need regular attention as threats and business needs change. We keep firmware up to date, review rules that are no longer needed and check that settings still match how your business works.',
    ],
    takeaway: 'A well-managed firewall keeps your network secure without getting in the way of work.',
  },

  'lan-wan-support': {
    heading: 'Connecting people, offices and systems',
    lead:
      'Your local network links devices within an office, while your wide area network connects offices, data centres and cloud services. Both need to be reliable, secure and easy to grow.',
    paragraphs: [
      'We configure and support managed switches, segmented networks and the links between sites. Separating traffic for different purposes, such as guests, phones and business systems, improves both security and performance.',
      'For businesses with more than one location, we set up and maintain the connections that let offices work as one, including resilient links and modern routing. Clear documentation makes it straightforward to add sites, staff or services as you grow.',
    ],
    takeaway: 'A well-designed network connects your whole business securely and leaves room to grow.',
  },

  'proactive-it-maintenance': {
    heading: 'Preventing problems before they start',
    lead:
      'Many IT failures give warning signs long before they cause disruption: a disk starting to fail, updates left uninstalled or backups that quietly stopped running. Proactive maintenance catches these early.',
    paragraphs: [
      'We carry out regular health checks across your systems, apply updates, tidy up storage and review security settings. Backups are not just scheduled but tested, so you know your data can actually be restored when it matters.',
      'Each review produces clear reporting on the state of your IT and anything that needs attention. Over time, this helps you plan upgrades and budget for replacements instead of dealing with emergencies.',
    ],
    takeaway: 'Regular maintenance replaces unexpected outages with planned, manageable work.',
  },

  'it-monitoring': {
    heading: 'Knowing about problems before your users do',
    lead:
      'When a server runs out of space or a critical service stops, staff often find out first, usually when they cannot work. Monitoring turns that around so issues are spotted and dealt with early.',
    paragraphs: [
      'We monitor the health of your servers, devices, networks and key services, watching for signs such as high resource use, failed services, expiring security certificates and unusual activity. When something crosses a warning threshold, our team is alerted.',
      'Many issues can be resolved before anyone notices a problem. Monitoring data also shows long-term trends, helping you understand when systems need upgrading.',
    ],
    takeaway: 'Continuous monitoring catches small issues early, before they turn into disruptive outages.',
  },

  'patch-management': {
    heading: 'Updates that protect you without disrupting work',
    lead:
      'Software updates close security gaps that attackers actively look for, yet installing them carelessly can break applications or interrupt people mid-task. Patch management strikes the right balance.',
    paragraphs: [
      'We test updates on a small group of devices first, then roll them out in planned stages across the business. Restarts are scheduled around working hours, so updates happen without catching people in the middle of their work.',
      'Clear reporting shows which devices are up to date and which still need attention. That gives you confidence that your systems are protected, and evidence to share if customers or insurers ask how you manage security.',
    ],
    takeaway: 'Structured patching keeps systems secure while keeping disruption to a minimum.',
  },

  'it-amc-services': {
    heading: 'All your IT support under one clear agreement',
    lead:
      'Arranging IT help one job at a time makes costs hard to predict and leaves no one with a full picture of your systems. An annual maintenance contract brings everything together.',
    paragraphs: [
      'Under an AMC, your business has a single agreement covering remote helpdesk support, planned onsite maintenance and regular reviews of your IT. A dedicated account manager gets to know your setup and your priorities, so advice is based on how your business actually works.',
      'Regular reporting shows what support has been provided and where improvements could be made. With predictable costs and a long-term plan, IT becomes something you manage with confidence rather than something you react to.',
    ],
    takeaway: 'One agreement, one team and a clear plan make IT support simpler to manage and budget for.',
  },
};

export function getITServiceOverview(slug: string): ITServiceOverview | undefined {
  return itSupportOverviews[slug];
}
