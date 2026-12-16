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

// ---------------------------------------------------------------------------
// Second text section: "Is this right for you?" guidance, shown lower on the
// page (between the scope cards and the FAQs). Same rules as above: no
// certifications, response times or figures unless Techsteps confirms them.
// ---------------------------------------------------------------------------

export interface ITServiceGuidance {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
}

export const itSupportGuidance: Record<string, ITServiceGuidance> = {
  'remote-it-support': {
    heading: 'Is remote support the right fit for your team?',
    paragraphs: [
      'Remote support suits businesses whose staff rely on laptops, desktops and cloud applications day to day, whether they work in the office, at home or across several sites. It is usually the quickest way to deal with password problems, software errors, email issues and slow devices.',
      'It works best alongside onsite support for the jobs that need hands-on attention. Before you start, it helps to have a simple list of your users, devices and key applications, so our team can get to know your setup and help from the first call.',
    ],
  },

  'onsite-it-support': {
    heading: 'When to book an engineer on site',
    paragraphs: [
      'Onsite support is the right choice when the problem is physical, such as hardware that will not start, cabling faults, new equipment to install or comms room checks. It also suits offices that prefer regular planned visits so small issues are dealt with before they grow.',
      'Many businesses pair it with remote support, keeping visits for the work that genuinely needs someone present. Letting us know about access arrangements, parking and any security requirements in advance helps each visit run smoothly.',
    ],
  },

  'technical-support': {
    heading: 'Who technical support is designed for',
    paragraphs: [
      'Technical support suits businesses without a dedicated IT team, or with a small team that needs extra help. Staff get one place to report problems with computers, software, email or connectivity, without needing to know what is causing them.',
      'If you already know where most problems come from, a more focused service such as network or Microsoft 365 support may sit alongside it. A short conversation about the issues your team faces most often is the best place to start.',
    ],
  },

  'it-troubleshooting': {
    heading: 'When a problem needs deeper investigation',
    paragraphs: [
      'Troubleshooting is the right step when a fault keeps coming back after the usual fixes, such as repeated crashes, freezes, error screens or a device that is slower than it should be. It is also useful before deciding whether to repair or replace a machine.',
      'It helps to note when the problem happens, what the user was doing and any error messages that appear. Even rough notes like these can shorten the investigation considerably.',
    ],
  },

  'office-it-setup': {
    heading: 'Planning a new or refreshed office?',
    paragraphs: [
      'Office IT setup suits businesses moving into new premises, expanding into extra space or reorganising their current layout. It works best when we are involved early, before desks, power and network points are finalised.',
      'A floor plan, a headcount and a list of the equipment you already have give us everything we need to plan. If you are moving from another office, our relocation service can handle taking down and moving the existing equipment too.',
    ],
  },

  'it-infrastructure-support': {
    heading: 'Is your infrastructure getting the attention it needs?',
    paragraphs: [
      'Infrastructure support suits businesses that keep servers, network equipment or a comms cabinet on site. If nobody has looked closely at your power, cabling or cooling for a while, a review is a sensible first step.',
      'It often works alongside IT monitoring and proactive maintenance, which keep watch between visits. Any existing diagrams, equipment lists or supplier details you can share will help us build an accurate picture quickly.',
    ],
  },

  'printer-support-services': {
    heading: 'When printer support makes sense',
    paragraphs: [
      'Printer support suits any office where printing is part of daily work, from invoices and contracts to labels and delivery notes. It is especially useful when printers are shared across teams or used from laptops and phones.',
      'It helps to know the make and model of your printers and how staff connect to them. If you are adding new devices, our hardware installation service can set them up as part of the same visit.',
    ],
  },

  'laptop-support': {
    heading: 'Is laptop support right for your business?',
    paragraphs: [
      'Laptop support suits businesses whose staff work on the move, from home or across several sites. It covers everyday problems, upgrades and keeping devices consistent, so people can work wherever they need to.',
      'When a laptop needs physical repair, our hardware repair service takes over. A simple record of who has which device makes support quicker and helps you plan replacements.',
    ],
  },

  'hardware-repair-services': {
    heading: 'Should you repair or replace?',
    paragraphs: [
      'Repair is worth considering for devices that are otherwise in good condition but have a specific fault, such as a damaged screen, a worn keyboard, a failed charging port or overheating. It is often quicker and cheaper than buying new.',
      'If a device is near the end of its useful life, we will say so. In that case, our procurement service can source a replacement, and the old device can be securely wiped and reused or recycled through Techsteps.',
    ],
  },

  'hardware-installation-services': {
    heading: 'When to bring in installation support',
    paragraphs: [
      'Installation support suits businesses adding servers, network equipment, workstations or meeting room technology, especially where new kit must work with existing systems. It is also useful when replacing equipment that is already in service.',
      'Sharing the equipment list, the planned location and any timing constraints in advance lets us plan the work around your business. If you have not bought the hardware yet, our procurement service can help you choose it.',
    ],
  },

  'it-equipment-procurement': {
    heading: 'Is procurement support right for you?',
    paragraphs: [
      'Procurement support suits businesses planning a hardware refresh, equipping new starters or standardising the devices used across teams. It is particularly useful when you want equipment that will be easy to support for years to come.',
      'Knowing what each role needs, how many devices are required and when they are needed helps us recommend the right options. When old equipment is retired, it can go through Techsteps for secure data wiping and responsible reuse or recycling.',
    ],
  },

  'software-installation': {
    heading: 'When managed software installation pays off',
    paragraphs: [
      'Managed installation suits businesses rolling out new applications, onboarding staff regularly or keeping software consistent across many devices. The more devices you have, the more time a consistent approach saves.',
      'It helps to know which applications each team uses and how licences are bought. If devices are due an operating system upgrade, it often makes sense to plan both pieces of work together.',
    ],
  },

  'operating-system-support': {
    heading: 'Is an operating system review due?',
    paragraphs: [
      'Operating system support suits businesses running devices that are due an upgrade, behaving inconsistently or reaching the end of vendor support. It is also worth considering when security settings differ from one machine to the next.',
      'A list of your devices and the business applications they run lets us check compatibility before any changes are made. Software installation and patch management can then keep things consistent after the upgrade.',
    ],
  },

  'microsoft-365-support': {
    heading: 'Who benefits most from Microsoft 365 support',
    paragraphs: [
      'Microsoft 365 support suits businesses that rely on Outlook, Teams, SharePoint or OneDrive but do not have the time or specialist knowledge to manage them properly. It is also useful after a migration, when settings need tidying up.',
      'Telling us how your teams share files, who should have access to what, and any security requirements from customers or insurers helps us shape the setup around how you work.',
    ],
  },

  'email-support': {
    heading: 'When it is time to look at your email',
    paragraphs: [
      'Email support suits businesses whose messages land in spam, bounce unexpectedly or stop syncing to phones. It is also worth considering if your staff are receiving more phishing emails, or if you are moving away from an older email system.',
      'Access to your domain settings and a list of the mailboxes you use will let us check your setup quickly. If you use Microsoft 365, email support works closely with our Microsoft 365 service.',
    ],
  },

  'network-troubleshooting': {
    heading: 'When to call in network troubleshooting',
    paragraphs: [
      'Network troubleshooting is the right step when connections drop, speeds fall at certain times of day or some users can reach systems while others cannot. It is also valuable after changes to the network that have not gone to plan.',
      'Noting when problems happen, which areas or users are affected and any recent changes gives our engineers a head start. Once the fault is fixed, LAN and WAN support or IT monitoring can help keep the network stable.',
    ],
  },

  'wifi-support': {
    heading: 'Is your Wi-Fi holding your team back?',
    paragraphs: [
      'Wi-Fi support suits offices with dead spots, connections that drop during video calls, or wireless networks that have grown piecemeal over time. It is also useful when you move premises or change your office layout.',
      'A floor plan and a rough idea of where people struggle with the signal help us plan the assessment. If wired connections or switches need work too, our LAN and WAN support can cover them at the same time.',
    ],
  },

  'router-firewall-support': {
    heading: 'Does your firewall need attention?',
    paragraphs: [
      'Router and firewall support suits businesses whose firewall was set up years ago and rarely reviewed, or who need secure remote access for staff working away from the office. It is also important when customers or insurers ask how your network is protected.',
      'Details of your current equipment, internet connections and remote access needs help us review the setup. Patch management and IT monitoring can then help keep it secure and up to date.',
    ],
  },

  'lan-wan-support': {
    heading: 'Is your network ready for what comes next?',
    paragraphs: [
      'LAN and WAN support suits businesses with several offices, growing teams or networks that have expanded without a clear plan. It is particularly useful when guests, phones and business systems all share the same network.',
      'Existing network diagrams, equipment details and information about your internet links help us understand your starting point. Network troubleshooting is available if you have a specific problem that needs fixing first.',
    ],
  },

  'proactive-it-maintenance': {
    heading: 'Is proactive maintenance right for your business?',
    paragraphs: [
      'Proactive maintenance suits businesses that would rather prevent problems than react to them, especially where downtime is costly. It is a natural next step if you find the same kinds of issues coming up again and again.',
      'It works hand in hand with IT monitoring and patch management, and can form part of an annual maintenance contract. A list of your systems and how important each one is to the business helps us set the right priorities.',
    ],
  },

  'it-monitoring': {
    heading: 'Who benefits most from IT monitoring',
    paragraphs: [
      'Monitoring suits businesses that depend on servers, network equipment or key online services, where an unnoticed failure would stop people working. It is also useful for spotting gradual problems such as storage filling up or certificates nearing expiry.',
      'Telling us which systems matter most and who should be contacted when something goes wrong helps us set up sensible alerts. Proactive maintenance can then act on what monitoring finds.',
    ],
  },

  'patch-management': {
    heading: 'When structured patching becomes essential',
    paragraphs: [
      'Patch management suits businesses with more devices than can comfortably be updated by hand, or where updates are currently left to individual users. It is also important when customers, insurers or regulators ask how you keep systems secure.',
      'Knowing which applications your business depends on and when work is least likely to be interrupted helps us plan the update schedule. Operating system support can help bring older devices up to date first.',
    ],
  },

  'it-amc-services': {
    heading: 'Is an annual maintenance contract right for you?',
    paragraphs: [
      'An AMC suits businesses that want predictable IT costs and a single, long-term partner for support, maintenance and planning. It is particularly useful for growing businesses that have outgrown arranging help one job at a time.',
      'The contract can bring together remote and onsite support, monitoring, maintenance and regular reviews, shaped around your priorities. A conversation about your systems, your team and where IT causes the most frustration is the best starting point.',
    ],
  },
};

export function getITServiceGuidance(slug: string): ITServiceGuidance | undefined {
  return itSupportGuidance[slug];
}
