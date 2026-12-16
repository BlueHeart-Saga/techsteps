export interface ITScenario {
  number: string;
  title: string;
  description: string;
  descriptionIsHtml?: boolean;
  impact?: string;
}

export interface ITScopeItem {
  stage?: string;
  title: string;
  description: string;
}

export interface ITSubService {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  metaTitle?: string;
  htmlTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  faqSubtitle?: string;
  shortDescription: string;
  longDescription: string;
  ctaButtonText?: string;
  benefits: string[];
  featuresHeading?: string;
  features: string[];
  sla: string;
  customRoute?: string; // If reusing an existing page
  faqs: { question: string; answer: string; answerIsHtml?: boolean }[];
  scenariosEyebrow?: string;
  scenariosHeading?: string;
  scenariosFooterLabel?: string;
  scenarios?: ITScenario[];
  scopeEyebrow?: string;
  scopeHeading?: string;
  scopeFooterText?: string;
  scopeItems?: ITScopeItem[];
  workflowEyebrow?: string;
  workflowHeading?: string;
  workflowSteps?: { step: number; title: string; description: string }[];
  standardsEyebrow?: string;
  standardsHeading?: string;
  standards?: { title: string; description: string; badge?: string }[];
}

export interface ITCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
  services: ITSubService[];
}

export const itSupportCategories: ITCategory[] = [
  {
    id: 'helpdesk-support',
    name: 'Helpdesk Support',
    description: 'Rapid remote and on-site technical resolution to keep UK workforces productive.',
    iconName: 'helpdesk',
    services: [
            {
        slug: 'remote-it-support',
        metaTitle: 'Remote IT Support Services UK | TechSteps',
        metaDescription: 'Remote IT Support from TechSteps UK. Fully compliant and certified. Get a fast, no-obligation quote. Trusted by UK businesses and public sector bodies.',
        keywords: [
          'Remote IT Support Services UK',
          'Remote IT Support UK',
          'Managed Remote IT Support',
          'Business Remote IT Support',
          'Remote Technical Assistance UK',
          'Computer Troubleshooting Services UK',
          'Remote Software Support UK',
          'Remote IT Helpdesk UK',
          'Remote Desktop Support UK',
          'IT Maintenance Support UK'
        ],
        name: 'Remote IT Support',
        category: 'Helpdesk Support',
        categorySlug: 'helpdesk-support',
        shortDescription: 'Reliable remote IT support, computer troubleshooting, software support and IT maintenance.',
        longDescription: 'Our remote IT support services help businesses resolve everyday technical issues without requiring onsite visits. From computer troubleshooting and software assistance to system updates and connectivity issues, our technical support team helps employees maintain access to essential IT systems and continue their daily operations.',
        benefits: [
          'Resolve technical issues remotely with minimal disruption',
          'Access IT assistance without waiting for onsite visits',
          'Reduce employee downtime through timely technical support',
          'Maintain business operations with ongoing remote assistance'
        ],
        features: [
          'Remote desktop access and technical troubleshooting',
          'User account access and password reset assistance',
          '<a href="/it-support/software-installation" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Software installation</a>, configuration and troubleshooting',
          'Remote system updates and routine maintenance'
        ],
        sla: '15-minute priority remote response',
        scenariosHeading: 'When Remote IT Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Employees are unable to access business applications',
            description: 'Remote technical assistance helps identify login problems, application errors and access issues, allowing employees to regain access to the tools they need for daily work.',
            impact: 'Direct Technical Assistance'
          },
          {
            number: '02',
            title: 'Computer problems interrupt daily operations',
            description: 'Remote IT support helps troubleshoot slow computers, software errors, system issues and device performance problems without requiring an onsite visit.',
            impact: 'Remote Troubleshooting and Resolution'
          },
          {
            number: '03',
            title: 'Network issues affect multiple employees',
            description: 'Technical teams investigate <a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">internet connectivity</a>, network access and shared system issues to identify the cause and restore access for affected employees.',
            descriptionIsHtml: true,
            impact: 'Network Issue Resolution'
          },
          {
            number: '04',
            title: 'Your internal IT team needs additional support',
            description: 'Remote IT support provides additional technical assistance for routine troubleshooting, software issues, and employee support during busy periods or increased support requirements.',
            impact: 'Additional IT Support Capacity'
          }
        ],
        standardsHeading: 'Remote IT Support & Service Delivery',
        standards: [
          {
            title: 'Remote Technical Assistance',
            description: 'Providing remote assistance to employees to identify and resolve computer problems, software errors, and everyday technical issues.',
            badge: 'Remote Issue Resolution'
          },
          {
            title: 'Desktop & Application Support',
            description: 'Troubleshooting desktop performance, application errors, installation issues, and software access problems to keep business systems running.',
            badge: 'Desktop & Software Support'
          },
          {
            title: 'Network & Connectivity Support',
            description: 'Identifying and resolving internet connectivity, network access, and remote connection issues that interrupt employee productivity.',
            badge: 'Network Troubleshooting'
          },
          {
            title: 'System Maintenance & Updates',
            description: 'Supporting routine system updates, software maintenance, and technical checks to maintain device performance and reduce recurring IT issues.',
            badge: 'Ongoing Remote Maintenance'
          }
        ],
        workflowHeading: 'Remote IT Support for Everyday Business Needs',
        workflowSteps: [
          {
            step: 1,
            title: 'Employee Technical Assistance',
            description: 'Helping employees resolve everyday computer, software, and access issues to maintain smooth working operations.'
          },
          {
            step: 2,
            title: 'Computer & Software Troubleshooting',
            description: 'Identifying and resolving system errors, application problems, and device performance issues remotely.'
          },
          {
            step: 3,
            title: 'Network & Connectivity Assistance',
            description: 'Supporting employees with internet access, network connectivity, and remote working connection problems.'
          },
          {
            step: 4,
            title: 'IT System Maintenance',
            description: 'Assisting with software updates, system configurations, and routine maintenance to support business IT operations.'
          }
        ],
        scopeItems: [],
        faqs: [
          {
            question: 'How fast do your remote technicians respond?',
            answer: 'We provide immediate Tier-2 intake with an average response time of under 15 minutes for critical workplace issues.'
          },
          {
            question: 'Is your remote connection secure?',
            answer: 'Yes. All remote support sessions utilize end-to-end 256-bit AES encryption, multi-factor authentication, and explicit end-user permission prompts.'
          },
          {
            question: 'Can you support hybrid and work-from-home staff?',
            answer: 'Yes. Our remote support infrastructure operates seamlessly across remote staff laptops, home Wi-Fi setups, and mobile devices anywhere in the UK.'
          },
          {
            question: 'What SLA response times do you guarantee for remote IT support?',
            answer: 'We offer a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations, with same-day resolution for standard service desk tickets.'
          },
          {
            question: 'Is remote IT support delivered remotely, on-site, or through a blended model?',
            answer: 'We provide an efficient blended model: 95%+ of everyday software and account tickets are resolved instantly via remote access, with nationwide on-site engineers dispatched whenever <a href="/it-support/hardware-repair-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">physical hardware fails</a>.',
            answerIsHtml: true
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our field engineers cover all major UK metropolitan hubs, business parks, and enterprise corridors across England, Scotland, and Wales.'
          },
          {
            question: 'Can you co-manage remote IT support alongside our internal IT team?',
            answer: 'Yes. We frequently act as an escalation partner or provide overflow helpdesk capacity for internal IT departments, managing routine desktop snags so your team can focus on core projects.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts.'
          }
        ]
      },
            {
        slug: 'onsite-it-support',
        metaTitle: 'Onsite IT Support Services UK | Business IT Support – TechSteps',
        htmlTitle: 'Onsite IT Support Services | TechSteps UK',
        metaDescription: 'Onsite IT Support from TechSteps UK. Full chain of custody on every job. Speak to our UK team today. Trusted by UK businesses and public sector bodies.',
        keywords: [
          'Onsite IT Support Services UK',
          'Onsite IT Support UK',
          'Business IT Support UK',
          'Onsite Computer Support UK',
          'Onsite Hardware Support UK',
          'Workstation Setup Services UK',
          'Onsite IT Maintenance UK',
          'Emergency Onsite IT Support',
          'Field Engineering Support UK',
          'Workplace IT Support'
        ],
        name: 'Onsite IT Support Services',
        category: 'Helpdesk Support',
        categorySlug: 'helpdesk-support',
        shortDescription: 'Hands-on technical assistance, computer troubleshooting, workstation setup and hardware maintenance at business premises.',
        longDescription: 'TechSteps provides onsite IT support for businesses, covering hardware troubleshooting, workstation setup, network issues and equipment installation to keep daily IT operations running smoothly.',
        benefits: [
          'Hands-on technical assistance at business locations',
          'Onsite computer and hardware troubleshooting',
          'Support for workstation setup and equipment installation',
          'Reduced disruption through direct technical support'
        ],
        features: [
          'Computer hardware inspection and troubleshooting',
          'Workstation installation and configuration',
          'Network connectivity and cabling support',
          'Server room equipment checks and maintenance'
        ],
        sla: '4-hour nationwide on-site dispatch',
        scenariosHeading: 'When Onsite IT Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Computer hardware problems interrupt business operations',
            description: 'Onsite technicians inspect computers, identify hardware faults and provide hands-on troubleshooting to restore normal system functionality.',
            impact: 'Direct Hardware Assistance'
          },
          {
            number: '02',
            title: 'Office workstations require installation or setup',
            description: 'Onsite IT support covers <a href="/it-support/office-it-setup" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">workstation installation</a>, device configuration and equipment setup to prepare systems for employee use.',
            descriptionIsHtml: true,
            impact: 'Workstation Setup Support'
          },
          {
            number: '03',
            title: 'Network connectivity affects workplace productivity',
            description: 'Technicians investigate physical network connections, cabling issues, and connectivity problems to help restore access across office systems.',
            impact: 'Onsite Network Troubleshooting'
          },
          {
            number: '04',
            title: 'Business IT equipment needs regular maintenance',
            description: 'Onsite technical assistance helps inspect IT equipment, identify recurring hardware issues, and address <a href="/it-support/proactive-it-maintenance" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">maintenance requirements</a> before they disrupt daily operations.',
            descriptionIsHtml: true,
            impact: 'Onsite IT Support'
          }
        ],
        standardsHeading: 'Onsite IT Support & Technical Services',
        standards: [
          {
            title: 'Hardware Installation & Setup',
            description: 'Professional assistance with installing computers, configuring workstations and setting up business equipment.',
            badge: 'Workstation Installation'
          },
          {
            title: 'Computer & Device Troubleshooting',
            description: 'Hands-on inspection and troubleshooting of computer hardware, device faults and system performance.',
            badge: 'Onsite Technical Assistance'
          },
          {
            title: 'Network & Cabling Support',
            description: 'Physical network connection checks, cabling troubleshooting and equipment configuration to maintain workplace connectivity.',
            badge: 'Network Connectivity Support'
          },
          {
            title: 'IT Equipment Maintenance',
            description: 'Regularly inspect workplace IT equipment, identify hardware issues, and provide maintenance support to minimise operational disruptions.',
            badge: 'Preventive IT Maintenance'
          }
        ],
        workflowHeading: 'Onsite IT Support for Workplace Infrastructure',
        workflowSteps: [
          {
            step: 1,
            title: 'Workstation Installation',
            description: 'Setting up computers, connecting essential equipment and configuring workstations to meet everyday business requirements.'
          },
          {
            step: 2,
            title: 'Hardware Inspection',
            description: 'Examining computers, peripherals and IT equipment to identify physical faults and installation issues.'
          },
          {
            step: 3,
            title: 'Network & Equipment Support',
            description: 'Assisting with physical network connections, equipment configuration and hardware troubleshooting at business locations.'
          },
          {
            step: 4,
            title: 'Maintenance & Functionality Checks',
            description: 'Check installed equipment, verify device functionality, and address technical issues to support smooth workplace operations.'
          }
        ],
        scopeHeading: 'Onsite IT Support for Business Equipment',
        scopeItems: [
          {
            title: 'Workplace Equipment Setup',
            description: 'Install computers, connect peripherals and configure workstations.'
          },
          {
            title: 'Hardware Inspection',
            description: 'Inspect devices and identify hardware problems.'
          },
          {
            title: 'Network Support',
            description: 'Check network connections and resolve connectivity issues.'
          },
          {
            title: 'Maintenance Support',
            description: 'Check equipment functionality and identify maintenance needs.'
          }
        ],
        faqs: [
          {
            question: 'How fast can an onsite engineer arrive at our business premises?',
            answer: 'We provide nationwide rapid dispatch across the UK, offering guaranteed SLA response times as fast as 4 hours for critical hardware emergencies and same-day or next-day scheduled engineer visits.'
          },
          {
            question: 'Which areas of the UK are covered for onsite IT support?',
            answer: 'Our mobile field engineering fleet covers all major UK regions including Greater London, the South East, Midlands, North of England, Scotland, and Wales.'
          },
          {
            question: 'What types of hardware issues can your onsite engineers fix?',
            answer: 'Our engineers diagnose and resolve motherboards, power supplies, failed storage drives, damaged network interfaces, docking station faults, and <a href="/it-support/hardware-repair-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">desktop hardware malfunctions</a> with certified diagnostic tools.',
            answerIsHtml: true
          },
          {
            question: 'Can you assist with office workstation moves and new equipment setups?',
            answer: 'Yes. We provide end-to-end workstation deployment, including physical computer assembly, cable management, peripheral connection, OS configuration, and user testing.'
          },
          {
            question: 'Do we need an ongoing contract, or can we request ad-hoc onsite visits?',
            answer: 'We provide both flexible ad-hoc emergency dispatch and fully managed recurring onsite support agreements with tailored SLAs to suit your operational requirements.'
          },
          {
            question: 'How do your engineers handle physical network cabling and server room checks?',
            answer: 'Engineers perform structured cabling continuity checks, patch panel re-terminations, rack switch replacements, and server room UPS battery and environmental reviews.'
          },
          {
            question: 'Are TechSteps onsite engineers certified and background-checked?',
            answer: 'Yes. All TechSteps field engineers carry verified photo IDs, hold relevant vendor certifications (CompTIA, Microsoft, Cisco), and are DBS-checked for client premises security.'
          },
          {
            question: 'How do our staff request and track an onsite engineer visit?',
            answer: 'Your team can request onsite dispatch through our 24/7 web portal, phone desk (+44 1784 640216), or email. Real-time updates and technician arrival tracking are provided throughout the visit.'
          }
        ]
      },
            {
        slug: 'technical-support',
        metaTitle: 'Technical Support Services UK | Business IT Support – TechSteps',
        htmlTitle: 'Technical Support UK | TechSteps',
        metaDescription: 'Technical Support from TechSteps UK. Fully compliant and certified. Get a fast, no-obligation quote. Trusted by UK businesses and public sector bodies.',
        keywords: [
          'Technical Support Services UK',
          'Business Technical Support UK',
          'Managed Technical Support UK',
          'IT Technical Support UK',
          'Computer Technical Support UK',
          'Software Support Services UK',
          'Network Technical Support UK',
          'Corporate IT Technical Support',
          'Level 2 3 IT Support UK',
          'Technical Helpdesk Services UK'
        ],
        name: 'Technical Support Services UK',
        category: 'Helpdesk Support',
        categorySlug: 'helpdesk-support',
        shortDescription: 'Professional technical assistance for business IT systems, covering software troubleshooting, computer faults, network connectivity, and system configuration.',
        longDescription: 'TechSteps provides technical support services to businesses experiencing IT and system issues. Our support covers software troubleshooting, computer problems, network connectivity and system configuration to help maintain smooth business operations.',
        benefits: [
          'Technical assistance for business IT systems',
          'Support for hardware, software and network issues',
          'Faster identification of technical problems',
          'Reliable assistance with system configuration'
        ],
        features: [
          'Computer and operating system support',
          'Software installation and setup',
          'Network connectivity troubleshooting',
          'Email and application support'
        ],
        sla: '1-hour escalated engineering triage',
        scenariosHeading: 'When Technical Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Software errors interrupt business operations',
            description: 'Technical support helps identify application errors, resolve software issues and restore access to essential business tools.',
            impact: 'Technical Software Support'
          },
          {
            number: '02',
            title: 'Computer problems affect employee productivity',
            description: 'Troubleshooting system errors, performance issues and operating system problems to help employees continue their daily work.',
            impact: 'Computer Troubleshooting Support'
          },
          {
            number: '03',
            title: 'Network issues disrupt business connectivity',
            description: 'Identifying connection failures, <a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">network access problems</a> and configuration issues affecting workplace systems.',
            descriptionIsHtml: true,
            impact: 'Network Connectivity Assistance'
          },
          {
            number: '04',
            title: 'Email and application access problems occur',
            description: 'Resolving account access, <a href="/it-support/email-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">email configuration</a> and application login issues to maintain uninterrupted employee access.',
            descriptionIsHtml: true,
            impact: 'Application & Email Support'
          }
        ],
        standardsHeading: 'Technical Support for Essential Business Systems',
        standards: [
          {
            title: 'Computer & Hardware Support',
            description: 'Technical assistance for computer faults, device issues and hardware configuration to maintain workplace productivity.',
            badge: 'Hardware Support'
          },
          {
            title: 'Software & Application Assistance',
            description: 'Support with software installation, application errors and configuration problems affecting daily business activities.',
            badge: 'Application Support'
          },
          {
            title: 'Network & Connectivity Assistance',
            description: 'Troubleshooting network access, internet connections and communication issues across business systems.',
            badge: 'Connectivity Support'
          },
          {
            title: 'System Maintenance & Configuration',
            description: 'Assistance with system updates, software configuration and routine technical checks to maintain IT performance.',
            badge: 'System Configuration'
          }
        ],
        workflowHeading: 'Technical Support for Everyday IT Requirements',
        workflowSteps: [
          {
            step: 1,
            title: 'Computer Troubleshooting',
            description: 'Identifying computer errors, system issues and device problems affecting daily business activities.'
          },
          {
            step: 2,
            title: 'Software Assistance',
            description: 'Resolving application errors, installation issues and software configuration problems.'
          },
          {
            step: 3,
            title: 'Network Support',
            description: 'Troubleshooting connectivity issues, network access and communication problems.'
          },
          {
            step: 4,
            title: 'System Configuration',
            description: 'Assisting with software updates, system settings and routine technical maintenance.'
          }
        ],
        scopeEyebrow: 'TECHNICAL SUPPORT COVERAGE',
        scopeHeading: 'Support for Your Essential IT Requirements',
        scopeItems: [
          {
            title: 'Computer & Device Assistance',
            description: 'Troubleshooting computer faults, hardware issues and device performance problems.'
          },
          {
            title: 'Software Installation & Support',
            description: 'Installing applications, resolving software errors and configuring business tools.'
          },
          {
            title: 'Network & Connectivity Support',
            description: 'Identifying network problems and resolving internet connectivity issues.'
          },
          {
            title: 'System Updates & Maintenance',
            description: 'Supporting system updates, configuration checks and routine IT maintenance.'
          }
        ],
        faqs: [
          {
            question: 'What does TechSteps technical support cover?',
            answer: 'Our technical support covers computer and operating system troubleshooting, business application support, network and Wi-Fi connectivity, email synchronization, and system configuration.'
          },
          {
            question: 'How quickly can your technical engineers assist our team?',
            answer: 'We provide rapid response times with priority triage under 15 minutes for critical system halts and guaranteed same-day resolution for everyday technical support tickets.'
          },
          {
            question: 'Can technical support be provided remotely and onsite?',
            answer: 'Yes. We operate a blended support model with immediate remote screen-sharing assistance and UK-wide onsite engineering dispatch whenever physical hardware intervention is required.'
          },
          {
            question: 'Do you support both Windows and Mac environments?',
            answer: 'Yes. Our technical specialists provide full support for <a href="/it-support/operating-system-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Windows 10/11</a>, macOS, and hybrid multi-platform corporate environments.',
            answerIsHtml: true
          },
          {
            question: 'Can you help liaise directly with our third-party software vendors?',
            answer: 'Yes. When proprietary business applications (such as CRM, ERP, accounting, or industry-specific tools) fail, our senior engineers communicate directly with vendor support to expedite bug fixes.'
          },
          {
            question: 'How do our employees log technical support requests?',
            answer: 'Employees can log support tickets via our branded web portal, email our dedicated helpdesk, or call our UK support desk (+44 1784 640216).'
          },
          {
            question: 'Can you support hybrid and remote staff across the UK?',
            answer: 'Yes. Our secure remote management tools allow us to troubleshoot and configure laptops and workstations for remote and hybrid workers anywhere in the UK.'
          },
          {
            question: 'What SLAs do you offer for technical support?',
            answer: 'We offer defined Service Level Agreements covering 15-minute emergency triage, 1-hour critical response, and transparent ticket updates through resolution.'
          }
        ]
      },
      {
        slug: 'it-troubleshooting',
        name: 'IT Troubleshooting',
        category: 'Helpdesk Support',
        categorySlug: 'helpdesk-support',
        shortDescription: 'Systematic problem identification, crash triage, and permanent resolution.',
        longDescription: 'Intermittent crashes, boot errors, memory leaks, and unexplained slowdowns drain organizational productivity. Our systematic IT Troubleshooting methodology isolates hardware, firmware, and software variables to eradicate recurring issues once and for all.',
        benefits: [
          'Elimination of persistent, recurring technology bugs',
          'Hardware stress testing and thermals verification',
          'Corrupted operating system registry and profile repair',
          'Detailed post-incident reporting to prevent recurrence'
        ],
        features: [
          'Windows Blue Screen of Death (BSOD) minidump parsing',
          'Kernel event log tracing and performance profiling',
          'Peripheral driver conflict mediation',
          'System integrity verification (SFC/DISM automation)'
        ],
        sla: 'Same-day diagnostic resolution',
                scenariosHeading: 'When IT Troubleshooting Makes a Difference',
        scenarios: [
          {
                    number: '01',
                    title: 'Intermittent performance bottlenecks slowing daily operations',
                    description: 'Systematic bottleneck profiling across CPU throttling, disk I/O latency, and memory leaks to locate the exact source of sluggishness.'
          },
          {
                    number: '02',
                    title: 'Recurring blue screens (BSOD) or kernel panics on staff machines',
                    description: 'Kernel dump analysis, driver stack inspection, and memory hardware diagnostics to eliminate unpredictable crashes.'
          },
          {
                    number: '03',
                    title: 'Mysterious network packet loss or VoIP call dropouts',
                    description: '<a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Wireshark packet inspection</a>, QoS queue auditing, and hop-by-hop latency tracing to pinpoint degraded network links.',
                    descriptionIsHtml: true
          },
          {
                    number: '04',
                    title: 'Peripherals failing to connect across USB-C or Thunderbolt docks',
                    description: 'Firmware updates, controller renegotiation, and power-state debugging to resolve docking station anomalies.'
          }
],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
                    title: 'Hypothesis & diagnostics plan',
                    description: 'Define structured troubleshooting isolation steps to prevent random trial-and-error changes.'
          },
          {
                    title: 'Methodical isolation',
                    description: 'Systematically rule out hardware, OS, driver, and network layers with diagnostic verification at each phase.'
          },
          {
                    title: 'Definitive resolution',
                    description: 'Apply targeted fix, update firmware or replace degraded components to resolve the root underlying fault.'
          },
          {
                    title: 'Post-triage monitoring',
                    description: '24-hour observation period to confirm the symptom does not recur under standard operational load.'
          }
],
        faqs: [
          {
            question: 'What happens if a workstation cannot be repaired software-wise?',
            answer: 'If hardware fault is confirmed, we immediately stage a loan unit or replace the faulty SSD/motherboard/RAM from our <a href="/it-support/it-equipment-procurement" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">certified hardware inventory</a>.',
            answerIsHtml: true
          }
        ]
      }
    ]
  },
  {
    id: 'office-it-support',
    name: 'Office IT Support',
    description: 'Workplace technology provisioning, office moves, structured cabling, and daily equipment readiness.',
    iconName: 'office',
    services: [
            {
        slug: 'office-it-setup',
        metaTitle: 'Office IT Setup Services UK | Business IT Installation – TechSteps',
        htmlTitle: 'Office IT Setup Services UK | TechSteps',
        metaDescription: 'Office IT Setup from TechSteps UK. Trusted by UK businesses and public sector bodies. Full chain of custody on every job. Certified, secure and fully audited.',
        keywords: [
          'Office IT Setup Services UK',
          'Office IT Installation UK',
          'Workplace IT Setup UK',
          'Office Workstation Setup UK',
          'Office Network Setup UK',
          'Office Wi-Fi Setup UK',
          'Meeting Room AV Setup UK',
          'New Office IT Setup Services',
          'Commercial IT Fit Out UK',
          'Business Computer Setup UK'
        ],
        name: 'Office IT Setup Services UK',
        category: 'Office IT Support',
        categorySlug: 'office-it-support',
        shortDescription: 'Workstation installation, computer configuration, network cabling, Wi-Fi setup, and essential office equipment installation.',
        longDescription: 'Setting up a new office or upgrading your workplace? TechSteps provides office IT setup services, including workstation installation, computer configuration, network connections, Wi-Fi setup and essential equipment installation to prepare your business for daily operations.',
        benefits: [
          'Complete office IT equipment installation',
          'Organised workstation and cable setup',
          'Reliable office network connectivity',
          'Ready-to-use workplace technology'
        ],
        features: [
          'Office network and cabling installation',
          'Computer, monitor and docking station setup',
          'Meeting room technology installation',
          'Office Wi-Fi setup and configuration'
        ],
        sla: 'Turnkey project milestones with 0-downtime go-live',
        scenariosHeading: 'When Office IT Setup Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Setting up a new office location',
            description: 'Installing office computers, network connections, Wi-Fi equipment and workstations to prepare the workplace.',
            impact: 'Office Setup Assistance'
          },
          {
            number: '02',
            title: 'Expanding teams and employee workspaces',
            description: 'Setting up additional computers, monitors, docking stations and essential office IT equipment.',
            impact: 'Workspace Expansion Support'
          },
          {
            number: '03',
            title: 'Upgrading meeting rooms and conference facilities',
            description: 'Installing meeting room displays, video conferencing equipment and audio systems for business communication.',
            impact: 'Meeting Room Setup Support'
          },
          {
            number: '04',
            title: 'Establishing office network infrastructure',
            description: 'Setting up network connections, Wi-Fi access and separate business and guest network access.',
            impact: 'Network Infrastructure Setup'
          }
        ],
        standardsHeading: 'Essential Technology for Modern Workplaces',
        standards: [
          {
            title: 'Employee Workstation Setup',
            description: 'Preparing desks with computers, monitors and connected accessories for everyday work.',
            badge: 'Employee Workspace Setup'
          },
          {
            title: 'Structured Cabling Installation',
            description: 'Organising office data cabling and network connections for workplace devices.',
            badge: 'Office Cabling Setup'
          },
          {
            title: 'Conference Room Equipment',
            description: 'Setting up displays, microphones and video conferencing equipment for meetings.',
            badge: 'Meeting Room Technology'
          },
          {
            title: 'Office IT Equipment Configuration',
            description: 'Connecting and configuring printers, computers and other essential office devices.',
            badge: 'Business Equipment Setup'
          }
        ],
        workflowEyebrow: 'OFFICE SETUP PROCESS',
        workflowHeading: 'Preparing Your Office for Business Operations',
        workflowSteps: [
          {
            step: 1,
            title: 'Workplace Assessment',
            description: 'Reviewing office layouts, employee requirements and equipment needs before installation.'
          },
          {
            step: 2,
            title: 'Equipment Installation',
            description: 'Installing computers, monitors, network devices and essential workplace technology.'
          },
          {
            step: 3,
            title: 'Network Configuration',
            description: 'Connecting office devices, configuring Wi-Fi and setting up network infrastructure.'
          },
          {
            step: 4,
            title: 'Setup Verification',
            description: 'Checking installed equipment, testing connections and confirming systems are ready for use.'
          }
        ],
        scopeHeading: 'Essential Office IT Setup Requirements',
        scopeItems: [
          {
            stage: 'Planning',
            title: 'Workplace Setup Planning',
            description: 'Review office layouts, desk positions and equipment requirements.'
          },
          {
            stage: 'Installation',
            title: 'IT Equipment Installation',
            description: 'Install computers, monitors and essential office devices.'
          },
          {
            stage: 'Configuration',
            title: 'Network & Device Configuration',
            description: 'Connect devices and configure office Wi-Fi and network access.'
          },
          {
            stage: 'Completion',
            title: 'Final Setup Checks',
            description: 'Test equipment, verify connections and check system functionality.'
          }
        ],
        faqs: [
          {
            question: 'How early should we plan our office IT setup before moving in?',
            answer: 'We recommend engaging our IT setup team 3 to 6 weeks in advance of your move-in or expansion date to allow for site surveys, ISP line coordination, and <a href="/it-support/it-equipment-procurement" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">equipment procurement</a>.',
            answerIsHtml: true
          },
          {
            question: 'Can you carry out office IT setups outside of business hours or on weekends?',
            answer: 'Yes. We frequently deliver full office workstation fit-outs, cabling, and comms installations over weekends and evenings to ensure zero disruption to your daily operations.'
          },
          {
            question: 'What equipment is covered in an office workstation setup?',
            answer: 'Our workstation setups include unboxing and assembling PC/Mac desktops and laptops, mounting dual monitors on ergonomic arms, connecting docking stations, clean under-desk cable trunking, and peripheral testing.'
          },
          {
            question: 'Do you install and configure meeting room and boardroom technology?',
            answer: 'Yes. We install commercial 4K conference displays, video conferencing bars (Microsoft Teams Rooms, Zoom Rooms), ceiling microphones, and wireless screen-sharing systems.'
          },
          {
            question: 'How do you handle office network and Wi-Fi setup?',
            answer: 'We deploy structured data cabling (Cat6/Cat6a), install comms racks and PoE switches, and configure high-density enterprise <a href="/it-support/wifi-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Wi-Fi 6 access points</a> with segregated corporate and guest networks.',
            answerIsHtml: true
          },
          {
            question: 'Can you install printers, copiers, and network storage during setup?',
            answer: 'Yes. We connect network printers, configure <a href="/it-support/printer-support-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">centralized print drivers</a>, and set up local NAS or secure cloud storage access across all user accounts.',
            answerIsHtml: true
          },
          {
            question: 'What happens if an employee experiences an issue on day one?',
            answer: 'We provide dedicated Day-One Floor Walking engineering support, where our technicians remain on-site throughout your team’s first working day to assist employees directly.'
          },
          {
            question: 'How do you charge for office IT setup projects?',
            answer: 'We provide transparent, fixed-price project proposals tailored to your desk count, layout specifications, and technology requirements with guaranteed delivery milestones.'
          }
        ]
      },
      {
        slug: 'office-relocation',
        name: 'Office Relocation',
        category: 'Office IT Support',
        categorySlug: 'office-it-support',
        shortDescription: 'Certified IT relocation specialist services with secure, GPS-tracked fleet logistics.',
        longDescription: 'Relocating business IT requires specialist handling, anti-static packing, and precise de-racking. Leveraging our certified IT Logistics fleet, we transport your critical servers, workstations, and comms hardware with full consignment chain-of-custody and day-one re-commissioning.',
        benefits: [
          'Reuses our certified IT Relocations Specialist infrastructure',
          'Satellite-tracked vehicles with air-ride suspension',
          'Zero data loss and full audit compliance',
          'Guaranteed Monday morning operational readiness'
        ],
        features: [
          'Pre-move asset mapping and port labeling',
          'Anti-static flight-case server packing',
          'Post-move continuity testing and user floor-support',
          'Decommissioning and sanitisation of legacy office space'
        ],
        sla: 'Weekend turnaround with Day-1 go-live guarantee',
        customRoute: '/services/relocation',
                scenariosHeading: 'When Office IT Relocation Makes a Difference',
        scenarios: [
          {
                    number: '01',
                    title: 'Full corporate headquarters move to a new premises',
                    description: 'Coordinated de-commissioning, flight-case transit, and re-commissioning of comms racks, servers, and multi-floor workstation fleets.'
          },
          {
                    number: '02',
                    title: 'Zero-downtime weekend server migration',
                    description: 'Scheduled out-of-hours de-racking on Friday evening, secure GPS-tracked transport, and re-racking with full testing by Sunday afternoon.'
          },
          {
                    number: '03',
                    title: 'Inter-floor office consolidation or departmental restructuring',
                    description: 'Systematic audit, tagging, and relocation of IT assets with cable dressing and desk re-patching.'
          },
          {
                    number: '04',
                    title: 'Disposal of redundant legacy hardware during relocation',
                    description: 'Integrated certified ITAD collection for surplus equipment with compliant data sanitisation and zero-landfill recycling.'
          }
],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
                    title: 'Pre-move audit & inventory manifest',
                    description: 'Document every MAC address, asset serial number, and cabling port map prior to unplugging any hardware.'
          },
          {
                    title: 'Secure chain-of-custody transit',
                    description: 'Transportation in anti-static padded flight cases inside dedicated GPS-tracked security vehicles.'
          },
          {
                    title: 'Re-installation & systems boot',
                    description: 'Exact rack elevation re-assembly, patch lead replication, power sequencing, and SAN/switch health checks.'
          },
          {
                    title: 'Monday morning floor support',
                    description: 'Dedicated on-site engineering presence during the first working day to assist employees with immediate desk questions.'
          }
],
        faqs: [
          {
            question: 'How do you ensure zero data loss during server moves?',
            answer: 'We verify complete offline and cloud backups before physical de-racking, secure drives in padded anti-static transit cases, and transport them under strict chain of custody.'
          }
        ]
      },
      {
        slug: 'it-infrastructure-support',
        htmlTitle: 'IT Infrastructure Support Services UK | TechSteps',
        name: 'IT Infrastructure Support',
        category: 'Office IT Support',
        categorySlug: 'office-it-support',
        shortDescription: 'Proactive management of server racks, UPS units, switches, and comms rooms.',
        longDescription: 'Your comms room is the heartbeat of your enterprise. TechSteps maintains, optimizes, and protects your on-premise infrastructure. From uninterruptible power supply (UPS) load balancing and battery health audits to server rack airflow and patch management, we ensure 99.99% infrastructure uptime.',
        benefits: [
          'Reduces unplanned hardware outages and thermal throttling',
          'Ensures clean battery backup transitions during mains power cuts',
          'Regular physical inspection and dust mitigation in comms rooms',
          'Accredited ISO 9001 and ISO 27001 operational standards'
        ],
        features: [
          'Comms cabinet audit, re-termination, and aesthetic dressing',
          'UPS battery runtime testing and load simulation',
          'Environmental temperature and humidity sensor integration',
          'Core and distribution <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">switch firmware updates</a>'
        ],
        sla: '24/7 infrastructure telemetry monitoring',
                scenariosHeading: 'When IT Infrastructure Support Makes a Difference',
        scenarios: [
          {
                    number: '01',
                    title: 'Hypervisor or virtual machine cluster performance degradation',
                    description: 'Balancing compute workloads, resolving VM disk contention, and optimizing storage IOPS across VMware ESXi or Hyper-V clusters.'
          },
          {
                    number: '02',
                    title: 'Storage Area Network (SAN) or NAS capacity alerts',
                    description: 'Expanding LUN allocations, optimizing RAID arrays, configuring tiered storage, and decommissioning redundant volume snapshots.'
          },
          {
                    number: '03',
                    title: 'Active Directory corruption or domain controller replication failure',
                    description: 'Metadata cleanups, FSMO role verifications, and DNS zone integrity repairs to preserve domain authentication.'
          },
          {
                    number: '04',
                    title: 'Server room environmental & UPS battery alerts',
                    description: 'Inspecting cooling efficiency, <a href="/it-support/it-monitoring" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">sensor telemetry</a>, automatic transfer switches (ATS), and UPS runtime reserves.',
                    descriptionIsHtml: true
          }
],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
                    title: 'Infrastructure discovery & topology review',
                    description: 'Map interconnected switches, hosts, SAN fabrics, and domain controllers before implementing changes.'
          },
          {
                    title: 'Change control execution',
                    description: 'Implement infrastructure maintenance within agreed change windows with documented rollback safeguards.'
          },
          {
                    title: 'Cluster health & redundancy checks',
                    description: 'Verify failover high-availability (HA), quorum voting, and disaster recovery replication integrity.'
          },
          {
                    title: 'Audit & configuration log',
                    description: 'Provide updated topology schematics, capacity trend forecasts, and maintenance record logs.'
          }
],
        faqs: [
          {
            question: 'How often should UPS backup batteries be tested?',
            answer: 'We recommend scheduled semi-annual discharge tests and continuous voltage monitoring to replace aging cells before power disruptions strike.'
          }
        ]
      },
            {
        slug: 'printer-support-services',
        metaTitle: 'Printer Support Services UK | Business Printer Support – TechSteps',
        htmlTitle: 'Printer Support Services UK | TechSteps',
        metaDescription: 'Printer Support Services from TechSteps UK. Certified, secure and fully audited. Clear reporting and certification. Full chain of custody on every job.',
        keywords: [
          'Printer Support Services UK',
          'Business Printer Support UK',
          'Network Printer Support UK',
          'Office Printer Troubleshooting UK',
          'Printer Driver Setup UK',
          'Managed Print Support UK',
          'Wireless Printer Configuration UK',
          'Corporate Printing Support',
          'Print Queue Troubleshooting',
          'Printer Maintenance Services UK'
        ],
        name: 'Printer Support Services UK',
        category: 'Office IT Support',
        categorySlug: 'office-it-support',
        shortDescription: 'Printer driver installation, network connectivity setup, print queue troubleshooting, and wireless printer configuration.',
        longDescription: 'Reduce printing disruptions with professional printer support services. TechSteps assists businesses with printer installation, configuration, network connectivity, print queue management and troubleshooting to keep printing operations running smoothly.',
        benefits: [
          'Resolve printer errors and driver issues',
          'Reduce printing delays and interruptions',
          'Support secure business document printing',
          'Maintain reliable network printer access'
        ],
        features: [
          'Printer driver installation and configuration',
          'Network printer setup and connectivity support',
          'Printer queue and error troubleshooting',
          'Wireless and mobile printing configuration'
        ],
        sla: 'Same-day driver & spooler resolution',
        scenariosHeading: 'When Printer Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Office printers are unavailable across the network',
            description: 'Troubleshooting <a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">network connections</a>, printer settings and queue errors to restore printing access.',
            descriptionIsHtml: true,
            impact: 'Network Printer Support'
          },
          {
            number: '02',
            title: 'Printer drivers cause installation or compatibility issues',
            description: 'Identifying driver conflicts, updating software and configuring printers for employee devices.',
            impact: 'Printer Configuration Support'
          },
          {
            number: '03',
            title: 'Printing delays affect daily business activities',
            description: 'Resolving stuck print jobs, queue errors and connectivity problems to restore normal printing.',
            impact: 'Print Queue Resolution'
          },
          {
            number: '04',
            title: 'Printers develop paper jams or hardware faults',
            description: 'Inspecting printer components, identifying mechanical issues and providing maintenance support.',
            impact: 'Printer Maintenance Support'
          }
        ],
        standardsHeading: 'Printer Support Standards & Service Approach',
        standards: [
          {
            title: 'Printer Issue Assessment',
            description: 'Identify printer errors, driver conflicts and connection problems to determine the right troubleshooting approach.',
            badge: 'Accurate Issue Diagnosis'
          },
          {
            title: 'Printer Setup & Configuration',
            description: 'Configure business printers, install drivers and establish network connections for employee devices.',
            badge: 'Smooth Printer Installation'
          },
          {
            title: 'Printing Security',
            description: 'Support secure printer configuration and appropriate access settings to protect business documents.',
            badge: 'Secure Printing Support'
          },
          {
            title: 'Ongoing Printer Maintenance',
            description: 'Help maintain printer performance by addressing recurring errors, paper jams and hardware issues.',
            badge: 'Reliable Printer Performance'
          }
        ],
        workflowHeading: 'How TechSteps Delivers Printer Support',
        workflowSteps: [
          {
            step: 1,
            title: 'Issue Assessment',
            description: 'Review printer errors, connectivity issues and user reports to identify the cause of printing disruptions.'
          },
          {
            step: 2,
            title: 'Printer Diagnostics',
            description: 'Check printer settings, drivers, network connections and hardware to locate the source of the problem.'
          },
          {
            step: 3,
            title: 'Issue Resolution',
            description: 'Apply the required configuration changes, driver updates or hardware fixes to restore printer functionality.'
          },
          {
            step: 4,
            title: 'Testing & Confirmation',
            description: 'Test printer operations, confirm successful output and verify that users can print as expected.'
          }
        ],
        scopeHeading: 'Know What\'s Covered in Printer Support',
        scopeItems: [
          {
            title: 'Printer connectivity checks',
            description: 'Review network connections, printer settings and driver compatibility to identify potential issues.'
          },
          {
            title: 'Printer driver setup',
            description: 'Install compatible printer drivers and configure printing settings across business devices.'
          },
          {
            title: 'Printing functionality checks',
            description: 'Test print quality, duplex printing, document output and secure printing settings.'
          },
          {
            title: 'Printer maintenance records',
            description: 'Document printer issues, maintenance activities and device details to support ongoing maintenance.'
          }
        ],
        faqs: [
          {
            question: 'What printer brands and models do you support?',
            answer: 'We support all major business printer brands, including HP, Canon, Xerox, Brother, Epson, Ricoh, Konica Minolta, and Lexmark across desktop, multifunction, and network production printers.'
          },
          {
            question: 'How do you resolve print spooler and stuck queue errors?',
            answer: 'Our engineers remotely restart and clear print spooler services, purge corrupted queue files, update driver ports, and optimize buffer settings to prevent future printing bottlenecks.'
          },
          {
            question: 'Can you configure secure PIN or badge-release printing?',
            answer: 'Yes. We configure secure follow-me printing and PIN authentication to protect confidential financial, legal, and HR documents from being left unattended on output trays.'
          },
          {
            question: 'How do you set up wireless and mobile printing?',
            answer: 'We configure enterprise AirPrint, <a href="/it-support/wifi-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Wi-Fi Direct</a>, and secure mobile printing profiles so staff can print seamlessly and securely from laptops, tablets, and smartphones.',
            answerIsHtml: true
          },
          {
            question: 'Can you deploy printers automatically across multiple computers?',
            answer: 'Yes. We package and distribute printer drivers and connection profiles silently using Microsoft Intune and Group Policy (GPO) for consistent setup across all company devices.'
          },
          {
            question: 'What should we do if our network printer keeps dropping offline?',
            answer: 'We diagnose IP conflicts, configure static DHCP reservations, verify switch port configurations, and update network card firmware to maintain stable printer connectivity.'
          },
          {
            question: 'Do you support scanner and scan-to-email / scan-to-folder configuration?',
            answer: 'Yes. We configure high-resolution scanning, OCR, scan-to-email with modern TLS authentication, and direct scan-to-cloud mapping (SharePoint, OneDrive, and secure SMB folders).'
          },
          {
            question: 'How quickly can a technician assist with an urgent printer issue?',
            answer: 'We provide priority remote assistance within 15 minutes for urgent print stoppage, and can dispatch <a href="/it-support/onsite-it-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">onsite technicians</a> across the UK if hardware replacement or physical maintenance is required.',
            answerIsHtml: true
          }
        ]
      }
    ]
  },
  {
    id: 'hardware-support',
    name: 'Hardware Support',
    description: 'Fleet-wide computer maintenance, certified component repairs, installations, and procurement.',
    iconName: 'hardware',
    services: [
            {
        slug: 'laptop-support',
        metaTitle: 'Laptop Support Services UK | Business Laptop Repairs – TechSteps',
        htmlTitle: 'Laptop Support Services UK | TechSteps',
        metaDescription: 'Laptop Support from TechSteps UK. Get a fast, no-obligation quote. Trusted by UK businesses and public sector bodies. Full chain of custody on every job.',
        keywords: [
          'Laptop Support Services UK',
          'Business Laptop Repairs UK',
          'Corporate Laptop Support',
          'Laptop Troubleshooting UK',
          'MacBook Support Services UK',
          'Windows Laptop Support UK',
          'Laptop Hardware Upgrades UK',
          'Laptop Battery Screen Replacement',
          'Enterprise Laptop Management',
          'Managed Laptop Support UK'
        ],
        name: 'Laptop Support Services UK',
        category: 'Hardware Support',
        categorySlug: 'hardware-support',
        shortDescription: 'Professional laptop troubleshooting, software installation, system updates, hardware repairs, and performance optimisation.',
        longDescription: 'Keep your workforce productive with dependable laptop support. TechSteps handles laptop troubleshooting, software installation, system updates, hardware upgrades and performance optimisation.',
        benefits: [
          'Faster laptop setup and configuration',
          'Extend laptop lifespan and reduce replacement costs',
          'Resolve screen, keyboard and power issues',
          'Support device management and enrolment'
        ],
        features: [
          '<a href="/it-support/operating-system-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Windows and macOS</a> setup',
          'SSD and RAM upgrades',
          'Battery and overheating diagnostics',
          'Temporary laptop support during repairs'
        ],
        sla: 'Next business day replacement & 24h repair triage',
        scenariosHeading: 'When Laptop Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Laptop screens crack or batteries fail',
            description: 'Diagnose screen damage and battery issues, then arrange suitable repairs or replacements.',
            impact: 'Hardware Repair Support'
          },
          {
            number: '02',
            title: 'Laptops overheat or run slowly',
            description: 'Check cooling systems, clean internal components and improve laptop performance.',
            impact: 'Laptop Performance Optimisation'
          },
          {
            number: '03',
            title: 'Keyboards or laptop components become damaged',
            description: 'Identify hardware faults and replace damaged components where possible.',
            impact: 'Component Replacement Support'
          },
          {
            number: '04',
            title: 'Laptops need storage or memory upgrades',
            description: 'Install SSDs and upgrade RAM to improve performance and extend device life.',
            impact: 'Storage & Memory Upgrades'
          }
        ],
        standardsHeading: 'Laptop Care & Performance Standards',
        standards: [
          {
            title: 'Hardware Health Checks',
            description: 'Identify battery, screen, keyboard and internal component issues through laptop inspections.',
            badge: 'Hardware Health Checks'
          },
          {
            title: 'Software & System Updates',
            description: 'Keep laptop operating systems, drivers and essential applications updated.',
            badge: 'Software & System Updates'
          },
          {
            title: 'Hardware Upgrade Support',
            description: 'Improve laptop performance with suitable SSD, RAM and component upgrades.',
            badge: 'Hardware Upgrade Support'
          },
          {
            title: 'Repair & Maintenance Support',
            description: 'Address common laptop faults and maintain device functionality through timely repairs.',
            badge: 'Repair & Maintenance Support'
          }
        ],
        workflowHeading: 'How TechSteps Delivers Laptop Support',
        workflowSteps: [
          {
            step: 1,
            title: 'Support Request',
            description: 'Review reported laptop issues and identify the support required.'
          },
          {
            step: 2,
            title: 'Laptop Diagnostics',
            description: 'Inspect hardware, software, battery health and system performance to locate faults.'
          },
          {
            step: 3,
            title: 'Repair & Resolution',
            description: 'Resolve issues through software updates, configuration changes or hardware repairs.'
          },
          {
            step: 4,
            title: 'Testing & Confirmation',
            description: 'Test laptop functionality and confirm the device is ready for use.'
          }
        ],
        scopeHeading: 'What Laptop Support Includes',
        scopeItems: [
          {
            title: 'Laptop fault assessment',
            description: 'Check hardware issues, identify required repairs and assess replacement component needs.'
          },
          {
            title: 'Hardware repair & replacement',
            description: 'Repair damaged components and replace faulty laptop parts where required.'
          },
          {
            title: 'Performance & functionality checks',
            description: 'Test laptop performance, battery operation, keyboard, screen, and system functionality.'
          },
          {
            title: 'Repair records & warranty details',
            description: 'Document completed repairs, replaced components, and applicable warranty information.'
          }
        ],
        faqs: [
          {
            question: 'Do you support both Apple MacBooks and Windows laptops?',
            answer: 'Yes. Our certified technicians support Apple MacBook Pro and MacBook Air devices as well as all enterprise Windows laptops from Dell, Lenovo, HP, Microsoft Surface, and ASUS.'
          },
          {
            question: 'How quickly can a broken laptop screen or degraded battery be replaced?',
            answer: 'Most standard screen and battery replacements are completed within 24 to 48 hours, with express same-day courier dispatch available for critical business users.'
          },
          {
            question: 'Can you upgrade older company laptops instead of buying new ones?',
            answer: 'Yes. Upgrading older mechanical hard drives or smaller SSDs to high-speed NVMe solid-state storage and expanding RAM can significantly boost performance at a fraction of replacement costs.'
          },
          {
            question: 'Do you provide loan laptops while employee devices are under repair?',
            answer: 'Yes. We can provision pre-configured temporary loaner laptops so your employees experience zero downtime while their primary device is serviced.'
          },
          {
            question: 'What causes laptops to overheat and how do you resolve it?',
            answer: 'Overheating is typically caused by clogged dust vents, failing cooling fans, or dried thermal paste. We clean internal heatsinks, service cooling fans, and reapply high-performance thermal paste.'
          },
          {
            question: 'Can you handle liquid damage or damaged keyboards?',
            answer: 'Yes. We conduct component-level inspections, ultrasonic cleaning for motherboard corrosion, and keyboard assembly replacements to restore liquid-damaged laptops.'
          },
          {
            question: 'How do you enroll and manage remote laptops securely?',
            answer: 'We configure zero-touch automated device enrollment using Microsoft Intune (Windows Autopilot) and Apple Business Manager with BitLocker/FileVault encryption.'
          },
          {
            question: 'Do your laptop repairs come with a warranty?',
            answer: 'Yes. All genuine replacement components and hardware repairs are backed by our comprehensive service warranty and documented return manifests.'
          }
        ]
      },
      {
        slug: 'hardware-repair-services',
        metaTitle: 'Hardware Repair Services UK | TechSteps',
        metaDescription: 'TechSteps offers hardware repair services in the UK for business laptops, servers and ports. Request your repair quote today.',
        keywords: [
          'hardware repair services UK',
          'Hardware Repair Services UK',
          'Business Hardware Repair UK',
          'Laptop Repair Services UK',
          'Server Hardware Repair UK',
          'Motherboard Repair UK',
          'Component Level Repair UK',
          'IT Equipment Repair UK'
        ],
        name: 'Hardware Repair Services UK',
        category: 'Hardware Support',
        categorySlug: 'hardware-support',
        shortDescription: 'Professional component-level repairs, motherboard fixes, screen swaps, and power circuit remediation for UK businesses.',
        longDescription: 'Before you replace costly equipment, our bench technicians examine it and trace the fault. From ultrasonic liquid damage cleaning and capacitor replacement to hinge and keyboard repairs, we repair business devices step by step.',
        ctaButtonText: 'Get a Hardware Repair Quote',
        benefits: [
          'We assess repair options before replacement',
          'Repairs handled in our UK electronics workshop',
          'We fit genuine OEM replacement parts',
          'Repairing devices extends their life and reduces waste'
        ],
        featuresHeading: 'Core Repair Capabilities',
        features: [
          'Component-level motherboard and power rail repair',
          'Precision screen and digitiser replacement',
          'Keyboard, trackpad and hinge rebuilding',
          'Internal fan cleaning, bearing lubrication and thermal repasting'
        ],
        sla: '24-to-48 hour workshop turnaround',
        scenariosEyebrow: 'Real Business Scenarios',
        scenariosHeading: 'When UK Hardware Repair Matters',
        scenariosFooterLabel: 'Our Approach',
        scenarios: [
          {
            number: '01',
            title: 'Critical server power supply (PSU) redundancy failure',
            description: 'We hot-swap the redundant power supply, check circuit loads and test each voltage rail.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '02',
            title: 'Degraded RAID array with failed enterprise SAS drives',
            description: 'We hot-swap failed drives, monitor the RAID rebuild and then check volume parity.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '03',
            title: 'Laptop motherboard short circuit or blown capacitor',
            description: 'We trace the short, micro-solder the board, replace SMD components and test power ICs.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '04',
            title: 'Damaged USB-C charging ports or Ethernet sockets',
            description: 'We re-solder surface-mount connectors, repair damaged tracks, anchor each port and test connectivity.',
            impact: 'Hands-On Engineering'
          }
        ],
        standardsEyebrow: 'Our Service Approach',
        standardsHeading: 'How We Support Your Repairs',
        standards: [
          {
            title: 'Support and Escalation',
            description: 'Our Tier-2 engineers take in your issue, review the details and pass complex faults to senior infrastructure specialists.',
            badge: 'Engineer-Led Intake'
          },
          {
            title: 'On-Site Engineering',
            description: 'Our field engineers travel from regional UK hubs, bringing diagnostic tools, loan devices and replacement parts.',
            badge: 'Field Support'
          },
          {
            title: 'Secure Data Handling',
            description: 'We work through AES 256-bit encrypted connections and record activity in audit logs to handle your information carefully.',
            badge: 'Encrypted Access'
          },
          {
            title: 'Transparent Governance',
            description: 'We share ticket updates as work moves forward, with Technical Account Managers coordinating your support and communication.',
            badge: 'Regular Updates'
          }
        ],
        workflowEyebrow: 'Repair Workflow',
        workflowHeading: 'Our Hardware Repair Process',
        workflowSteps: [
          {
            step: 1,
            title: 'Rapid Triage',
            description: 'You log a ticket by portal, phone or automated alert for review.'
          },
          {
            step: 2,
            title: 'Fault Diagnosis',
            description: 'Our engineers investigate root causes through secure remote sessions or site visits.'
          },
          {
            step: 3,
            title: 'Repair Work',
            description: 'We apply tested settings, replacement parts, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firmware updates or patches</a>.'
          },
          {
            step: 4,
            title: 'Testing and Sign-Off',
            description: 'We check results with users, review telemetry and document the work.'
          }
        ],
        scopeEyebrow: 'Our Repair Stages',
        scopeHeading: 'How Your Repair Progresses',
        scopeFooterText: 'How We Work',
        scopeItems: [
          {
            stage: 'Pre-work',
            title: 'Fault diagnosis and parts sourcing',
            description: 'We trace the fault to component level, <a href="/it-support/it-equipment-procurement" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">source parts</a> and ask for your approval first.'
          },
          {
            stage: 'Active',
            title: 'ESD-safe repair',
            description: 'Our technicians follow ESD procedures, using precision soldering stations and genuine replacement parts.'
          },
          {
            stage: 'Post-work',
            title: 'Load and temperature testing',
            description: 'We run thermal load tests on repaired hardware to check how it behaves under demand.'
          },
          {
            stage: 'Support',
            title: 'Handover and support',
            description: 'We return your device, explain the parts replaced and answer your follow-up questions.'
          }
        ],
        faqs: [
          {
            question: 'Do repairs come with a warranty?',
            answer: 'Yes, all hardware repairs and installed components include a full 12-month TechSteps parts-and-labour warranty.'
          }
        ]
      },
      {
        slug: 'hardware-installation-services',
        metaTitle: 'Hardware Installation Services UK | TechSteps',
        metaDescription: 'TechSteps provides hardware installation services in the UK for business servers, networks and workstations. Request your quote today.',
        keywords: [
          'hardware installation services UK',
          'Hardware Installation Services UK',
          'Business Hardware Installation UK',
          'Server Installation Services UK',
          'Network Hardware Installation UK',
          'Workstation Setup UK',
          'Rack Server Installation UK',
          'IT Equipment Installation UK'
        ],
        name: 'Hardware Installation Services UK',
        category: 'Hardware Support',
        categorySlug: 'hardware-support',
        shortDescription: 'Professional on-site mounting, rack cabling, and peripheral commissioning.',
        longDescription: 'Before new equipment goes live, our technicians plan, fit and test it properly. From server racking and network switch setup to workstation deployment and cabling, we install business hardware step by step.',
        ctaButtonText: 'Get a Hardware Installation Quote',
        benefits: [
          'Installation planned around your working hours',
          'On-site engineers for UK business locations',
          'Equipment configured to match your setup',
          'Tidy, labelled cabling makes future maintenance easier'
        ],
        featuresHeading: 'Core Installation Capabilities',
        features: [
          'Server, rack and power unit installation',
          'Switch, <a href="/it-support/router-firewall-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">router and firewall setup</a>',
          'Desktop, laptop and peripheral deployment',
          'Structured cabling, port labelling and connectivity testing'
        ],
        sla: 'Certified installation sign-off report',
        scenariosEyebrow: 'Real Business Scenarios',
        scenariosHeading: 'When UK Hardware Installation Helps',
        scenariosFooterLabel: 'Our Approach',
        scenarios: [
          {
            number: '01',
            title: 'New server and rack deployment for growing teams',
            description: 'We mount servers, connect power supplies, configure basic settings and test system startup.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '02',
            title: 'Office relocation requiring network equipment setup',
            description: 'We reconnect switches, routers and <a href="/it-support/wifi-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">access points</a>, then test connectivity across your workspace.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '03',
            title: 'Workstation rollout for new starters or refreshes',
            description: 'Our technicians unpack devices, connect peripherals, apply your settings and check user access.',
            impact: 'Hands-On Engineering'
          },
          {
            number: '04',
            title: 'Storage upgrades for servers running low on capacity',
            description: 'We check compatibility, fit new drives, configure storage and verify the system recognises them.',
            impact: 'Hands-On Engineering'
          }
        ],
        standardsEyebrow: 'Our Service Approach',
        standardsHeading: 'How We Support Your Installation',
        standards: [
          {
            title: 'Planning and Consultation',
            description: 'Our engineers discuss your requirements, review existing equipment and agree an installation plan with your team.',
            badge: 'Engineer-Led Planning'
          },
          {
            title: 'On-Site Engineering',
            description: 'Field engineers visit your premises with suitable tools, fitting accessories and testing equipment for the work.',
            badge: 'Field Support'
          },
          {
            title: 'Secure Configuration',
            description: 'We change default passwords, apply agreed access settings and record configurations to help protect your equipment.',
            badge: 'Access Controls'
          },
          {
            title: 'Clear Communication',
            description: 'We share progress updates, explain any site issues and coordinate the next steps with your contact.',
            badge: 'Regular Updates'
          }
        ],
        workflowEyebrow: 'Installation Workflow',
        workflowHeading: 'Our Hardware Installation Process',
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Enquiry',
            description: 'You share your equipment list, site details and preferred dates with us.'
          },
          {
            step: 2,
            title: 'Site Assessment',
            description: 'Engineers review space, power, cabling and network needs before fitting.'
          },
          {
            step: 3,
            title: 'Installation Work',
            description: 'We mount, connect and configure equipment to the agreed plan.'
          },
          {
            step: 4,
            title: 'Testing and Handover',
            description: 'We test performance with users and document the completed setup.'
          }
        ],
        scopeEyebrow: 'Our Installation Stages',
        scopeHeading: 'How Your Installation Progresses',
        scopeFooterText: 'How We Work',
        scopeItems: [
          {
            stage: 'Pre-work',
            title: 'Scope review and equipment checks',
            description: 'We confirm the equipment list, check compatibility and agree the work with you first.'
          },
          {
            stage: 'Active',
            title: 'Hardware fitting and configuration',
            description: 'Our technicians follow ESD procedures while mounting, cabling and configuring your new hardware.'
          },
          {
            stage: 'Post-work',
            title: 'Connectivity and performance testing',
            description: 'We check power, network connections and device behaviour to identify issues needing attention.'
          },
          {
            stage: 'Support',
            title: 'Handover and support',
            description: 'We walk you through the setup, share documentation and answer follow-up questions.'
          }
        ],
        faqs: [
          {
            question: 'Will you document installed assets in our asset database?',
            answer: 'Yes. Every installed item is tagged with a barcode and recorded with model, serial, MAC address, and location details in your ITAM portal.'
          }
        ]
      },
      {
        slug: 'it-equipment-procurement',
        htmlTitle: 'IT Equipment Procurement UK | TechSteps',
        name: 'IT Equipment Procurement',
        category: 'Hardware Support',
        categorySlug: 'hardware-support',
        shortDescription: 'Enterprise hardware sourcing with distributor pricing and circular ITAD trade-in rebates.',
        longDescription: 'Leverage TechSteps purchasing power to procure business hardware at tier-1 distributor discounts. We source enterprise Dell, HP, Lenovo, and Apple hardware, combined with trade-in rebates from retiring your existing assets through our certified ITAD facility.',
        benefits: [
          'Direct volume pricing from authorised UK hardware distributors',
          'Offset new hardware costs with trade-in values from old devices',
          'Pre-configured and imaged before arriving at your office',
          'Option for certified refurbished enterprise gear with warranty'
        ],
        features: [
          'Laptops, desktops, workstations, and thin clients',
          'Enterprise rack servers, SAS storage, and hyperconverged nodes',
          'Managed Cisco, Aruba, and UniFi network switches',
          'Monitors, docking stations, and ergonomic workspace accessories'
        ],
        sla: 'Express 48-hour delivery on core stock',
                scenariosHeading: 'When IT Equipment Procurement Makes a Difference',
        scenarios: [
          {
                    number: '01',
                    title: 'Sourcing enterprise-grade laptops during global supply chain delays',
                    description: 'Direct Tier-1 distributor relationships ensuring priority allocation of standardized Dell, Lenovo, or HP business models.'
          },
          {
                    number: '02',
                    title: 'Equipping 50 new hires with uniform work-from-home IT packages',
                    description: 'Procuring laptops, dual monitors, docks, headsets, and peripherals bundled and shipped directly to employees.'
          },
          {
                    number: '03',
                    title: 'Acquiring certified enterprise server components and SAN drives',
                    description: 'Sourcing genuine manufacturer-certified enterprise hard drives, memory kits, and network mezzanine cards with warranties.'
          },
          {
                    number: '04',
                    title: 'Procuring software licensing with volume corporate discounts',
                    description: 'Consolidating <a href="/it-support/microsoft-365-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Microsoft 365</a>, Adobe Creative Cloud, and endpoint security licenses under unified co-termed agreements.'
          }
],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
                    title: 'Needs analysis & specification',
                    description: 'Recommend business-grade specifications that prevent premature obsolescence and balance budget.'
          },
          {
                    title: 'Vendor negotiation & quote',
                    description: 'Leverage volume distributor partnerships to secure commercial discounts and guaranteed lead times.'
          },
          {
                    title: 'Order tracking & asset tagging',
                    description: 'Track logistics, pre-record device serial numbers, and apply custom <a href="/services/it-asset-tracking-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">asset barcode labels</a> prior to delivery.'
          },
          {
                    title: 'Warranty & support registration',
                    description: 'Register all equipment with manufacturer for 3-year or 5-year next-business-day on-site support warranties.'
          }
],
        faqs: [
          {
            question: 'Can we offset purchase costs by trading in old company laptops?',
            answer: 'Yes! As an accredited ITAD provider, we assess your retired fleet, apply residual market rebates directly to your invoice, and securely sanitize all drives.'
          }
        ]
      }
    ]
  },
  {
    id: 'software-support',
    name: 'Software Support',
    description: 'Application deployment, OS upgrades, Microsoft 365 administration, and enterprise email security.',
    iconName: 'software',
    services: [
      {
        slug: 'software-installation',
        metaTitle: 'Software Installation Services UK | TechSteps',
        metaDescription: 'Software Installation from TechSteps UK. Fully compliant and certified. Trusted by UK businesses and public sector bodies. Request a free quote today.',
        keywords: [
          'Business Software Installation UK',
          'Enterprise Software Deployment UK',
          'Managed Software Installation Services',
          'Remote Software Installation Support',
          'Corporate Software Deployment',
          'Application Packaging Services UK',
          'Bulk Software Installation',
          'Software Configuration Services'
        ],
        name: 'Software Installation',
        category: 'Software Support',
        categorySlug: 'software-support',
        shortDescription: 'Reliable software installation, automated deployment, application configuration, licence management and support.',
        longDescription: 'Deploy business applications across 10 or 1,000 devices efficiently. We package applications for silent, zero-touch deployment using Microsoft Intune and Group Policy, configure software settings, manage licence assignments, and ensure consistent installations across your business.',
        benefits: [
          'Faster deployment: automated installations run consistently in the background',
          'Improved software compliance through accurate licence assignment and tracking',
          'Consistent application configurations across all business departments',
          'Removal of outdated applications and conflicting software versions'
        ],
        features: [
          'MSI / Win32 application packaging for Intune and SCCM',
          'Bulk software deployment and subscription configuration',
          'Business application rollouts (Microsoft 365, Adobe Creative Cloud, AutoCAD)',
          'Automated prerequisite checks (.NET, Visual C++, Java runtimes)'
        ],
        sla: 'Guaranteed 15-Minute Response SLA',
        scenariosHeading: 'When Software Installation Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Deploying business applications across 100+ endpoints simultaneously',
            description: 'Creating silent MSI/Intune deployment packages with automated configuration, licence assignment, and consistent application settings.'
          },
          {
            number: '02',
            title: 'Installing specialist engineering and CAD software with network licensing',
            description: 'Deploying complex applications, configuring network licence servers, and validating software connectivity and access permissions.'
          },
          {
            number: '03',
            title: 'Configuring accounting and ERP software with business databases',
            description: 'Installing application clients, configuring ODBC drivers, SQL server connections, and security certificates for reliable database access.'
          },
          {
            number: '04',
            title: 'Removing conflicting software versions during application upgrades',
            description: 'Uninstalling outdated applications, removing residual configuration files, and deploying updated software with the latest <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">vendor patches</a>.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Installation Assessment',
            description: 'Request logged through the support portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Software Compatibility Analysis',
            description: 'Qualified engineers assess system requirements, application dependencies, licensing, and device compatibility through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Software Deployment',
            description: 'Implementation of tested application packages, installation configurations, licence assignments, and required software updates.'
          },
          {
            step: 4,
            title: 'Testing & Completion',
            description: 'Application functionality checks, user verification, deployment records, and post-installation documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Software compatibility & licence assessment',
            description: 'Check device specifications, <a href="/it-support/operating-system-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">operating system</a> requirements, application dependencies, and software licence availability before deployment.'
          },
          {
            title: 'Managed software deployment',
            description: 'Install business applications through silent deployment packages or automated scripts while minimising disruption to active users.'
          },
          {
            title: 'Application testing & functionality checks',
            description: 'Verify software performance, licence activation, file associations, application integrations, and user access after installation.'
          },
          {
            title: 'Installation records & configuration documentation',
            description: 'Document installation paths, application settings, licence assignments, and update procedures within your corporate IT documentation.'
          }
        ],
        faqSubtitle: 'Find answers about our Software Installation Services UK, application deployment processes, technical support, and nationwide service coverage.',
        faqs: [
          {
            question: 'Can you prevent employees from installing unauthorized applications?',
            answer: 'Yes. We configure AppLocker and Microsoft Intune application control policies to restrict unauthorized installations and ensure employees use IT-approved business applications.'
          },
          {
            question: 'What SLA response times do you guarantee for software installation?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine installation requests and software guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is software installation delivered remotely, on-site, or through a blended model?',
            answer: 'We provide flexible software installation support according to your business requirements. Application deployment, configuration, and troubleshooting can be completed through encrypted remote sessions. When physical device access or hardware-related assistance is required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site software installation?',
            answer: 'Our certified field engineering team provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business software installation requirements.'
          },
          {
            question: 'How does TechSteps protect company data during software installation?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you manage software deployment alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist application packaging, bulk deployment, software configuration, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to software installation? Are there long-term commitments?',
            answer: 'We provide flexible software installation and support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can employees request software installation and track progress?',
            answer: 'Employees can submit software installation requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'operating-system-support',
        metaTitle: 'Operating System Support Services UK | TechSteps',
        metaDescription: 'Operating System Support from TechSteps UK. GDPR-compliant service. Certified, secure and fully audited. Trusted by UK businesses and public sector bodies.',
        keywords: [
          'Operating System Support UK',
          'Managed OS Support Services',
          'Windows 11 Migration Services UK',
          'Windows Operating System Support',
          'macOS Support Services UK',
          'Linux Server Support UK',
          'OS Troubleshooting Services',
          'Operating System Maintenance UK',
          'Enterprise OS Management'
        ],
        name: 'Operating System Support',
        category: 'Software Support',
        categorySlug: 'software-support',
        shortDescription: 'Reliable operating system support, Windows 11 migrations, macOS upgrades, Linux support and OS maintenance.',
        longDescription: 'Keep your business devices running secure, reliable, and up-to-date operating systems. TechSteps manages Windows 10 to 11 migrations, macOS enterprise upgrades, and Linux server maintenance while maintaining system performance, security standards, and compatibility with existing business applications.',
        benefits: [
          'Seamless Windows 11 upgrades without disrupting business applications',
          'Improved security through UK Cyber Essentials configuration standards',
          'Faster system performance with optimized startup and resource usage',
          'Enhanced data protection through BitLocker and FileVault encryption'
        ],
        features: [
          'Operating system readiness assessments (TPM 2.0, Secure Boot, CPU compatibility)',
          'Group Policy configuration and enterprise security hardening',
          'User profile migration with secure data preservation',
          'OS troubleshooting, recovery, and system restoration'
        ],
        sla: 'Guaranteed 15-Minute Response SLA',
        scenariosHeading: 'When Operating System Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Migrating business devices from Windows 10 to Windows 11',
            description: 'Conducting hardware compatibility assessments, TPM 2.0 checks, and phased operating system upgrades while preserving user files and application settings.'
          },
          {
            number: '02',
            title: 'Resolving corrupted operating systems and recurring startup failures',
            description: 'Running DISM/SFC system repairs, rebuilding boot configurations, and restoring damaged system files to recover devices experiencing startup issues.'
          },
          {
            number: '03',
            title: 'Supporting mixed operating system environments across business devices',
            description: 'Managing <a href="/it-support/laptop-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Windows and macOS</a> environments, standardizing security configurations, enforcing encryption policies, and maintaining consistent access controls.'
          },
          {
            number: '04',
            title: 'Fixing corrupted user profiles and recurring login problems',
            description: 'Repairing damaged user profiles, restoring application settings, and resolving registry and account configuration issues while protecting existing user data.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Support request logged through the service portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'System Diagnostics',
            description: 'Qualified engineers investigate operating system errors, compatibility issues, security vulnerabilities, and performance problems through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Technical Resolution',
            description: 'Implementation of tested OS configurations, system repairs, security updates, driver installations, and required operating system upgrades.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'User verification, system performance testing, security configuration checks, and post-service documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'System backup & recovery assessment',
            description: 'Verify existing data backups, recovery points, hardware compatibility, and operating system requirements before performing system changes.'
          },
          {
            title: 'Secure operating system troubleshooting',
            description: 'Resolve corrupted system files, startup errors, registry issues, and configuration problems while protecting applications and user data.'
          },
          {
            title: 'Security updates & OS configuration',
            description: 'Install the latest <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">cumulative security updates</a>, configure BitLocker/FileVault encryption, and apply appropriate operating system security policies.'
          },
          {
            title: 'Performance testing & validation',
            description: 'Evaluate startup times, system resource usage, device stability, and event log errors before completing the support request.'
          }
        ],
        faqSubtitle: 'Find answers about our Operating System Support Services UK, Windows migration processes, technical support, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'How do you handle Windows 10 end-of-support migrations?',
            answer: 'We assess your existing device fleet, identify hardware that meets Windows 11 requirements, and recommend suitable upgrades or replacements. Our engineers carry out phased migrations with data backup and recovery planning to minimise disruption to business operations.'
          },
          {
            question: 'What SLA response times do you guarantee for operating system support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is operating system support delivered remotely, on-site, or through a blended model?',
            answer: 'We provide flexible operating system support depending on your technical requirements. System diagnostics, configuration changes, troubleshooting, and software updates can be completed through encrypted remote sessions. When physical hardware inspection or component replacement is required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business operating system requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage operating system support alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist OS troubleshooting, Windows migrations, security configuration, patch management, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to operating system support? Are there long-term commitments?',
            answer: 'We provide flexible operating system support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'microsoft-365-support',
        metaTitle: 'Microsoft 365 Support Services UK | TechSteps',
        metaDescription: 'Get expert Microsoft 365 support services UK businesses trust. TechSteps manages Exchange Online, SharePoint, Teams, OneDrive and cloud security.',
        keywords: [
          'Microsoft 365 Support UK',
          'Microsoft Office 365 Support Services',
          'Managed Microsoft 365 Services UK',
          'Microsoft 365 Administration UK',
          'Microsoft 365 Business Support',
          'Exchange Online Support UK',
          'SharePoint Support Services UK',
          'Microsoft Teams Support UK',
          'Microsoft 365 Cloud Management',
          'Microsoft 365 IT Support'
        ],
        name: 'Microsoft 365 Support',
        category: 'Software Support',
        categorySlug: 'software-support',
        shortDescription: 'Expert Microsoft 365 support, administration, Exchange Online, SharePoint, Teams, and cloud security.',
        longDescription: 'Get more from your Microsoft 365 environment with reliable administration and technical support. TechSteps manages Exchange Online, SharePoint, OneDrive, and Microsoft Teams, configuring identity protection, access permissions, email security, and Intune device management to keep your business connected and productive.',
        benefits: [
          'Experienced Microsoft 365 specialists available for technical support',
          'Enhanced account security through Conditional Access and MFA policies',
          'Streamlined cloud collaboration with organized document management',
          'Centralized device management with automated compliance and remote access controls'
        ],
        features: [
          'Exchange Online mailbox management, email security',
          'SharePoint document libraries, access permissions',
          'Microsoft Teams administration, voice configuration, and collaboration management',
          'Microsoft Entra ID identity protection, MFA policies, and Self-Service Password Reset'
        ],
        sla: 'Guaranteed 15-Minute Response SLA',
        scenariosHeading: 'When Microsoft 365 Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Resolving Microsoft 365 account access and authentication issues',
            description: 'Investigating MFA failures, verifying user identities, resetting authentication methods, and restoring secure account access through Microsoft Entra ID.'
          },
          {
            number: '02',
            title: 'Fixing SharePoint and OneDrive synchronization problems',
            description: 'Resolving file conflicts, synchronization errors, sharing restrictions, permission issues, and desktop application connectivity problems.'
          },
          {
            number: '03',
            title: 'Configuring business email, shared calendars, and meeting rooms',
            description: 'Setting up <a href="/it-support/email-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Exchange Online</a> shared mailboxes, calendar delegation, Send As permissions, and Microsoft Teams meeting room scheduling.'
          },
          {
            number: '04',
            title: 'Managing employee onboarding and Microsoft 365 account provisioning',
            description: 'Creating user accounts, assigning Microsoft 365 licences, configuring security groups, enrolling devices through Intune, and providing application access.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Support request logged through the service portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Technical Diagnostics',
            description: 'Qualified engineers investigate Microsoft 365 account issues, email delivery failures, collaboration errors, and security configurations through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Configuration & Resolution',
            description: 'Implementation of tested tenant configurations, mailbox settings, SharePoint permissions, Teams policies, and Microsoft 365 security updates.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'End-user verification, email delivery testing, application access checks, security configuration validation, and service documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Tenant access & permission assessment',
            description: 'Verify administrative access, user permissions, licence assignments, and existing security policies before making Microsoft 365 tenant changes.'
          },
          {
            title: 'Microsoft 365 administration & configuration',
            description: 'Apply required configurations across Entra ID, Exchange Online, SharePoint, Teams, and <a href="/it-support/software-installation" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Intune</a> using established security and administration practices.'
          },
          {
            title: 'Application access & functionality testing',
            description: 'Verify email delivery, Teams collaboration, SharePoint permissions, calendar access, and Outlook mobile synchronization with end users.'
          },
          {
            title: 'Configuration records & audit documentation',
            description: 'Document administrative changes, assigned licence plans, security settings, and configuration updates within the corporate IT support records.'
          }
        ],
        faqSubtitle: 'Find answers about our Microsoft 365 Support Services UK, cloud administration processes, technical assistance, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'Can you migrate our files from an on-premises file server to SharePoint Online?',
            answer: 'Yes. We support business file migrations using Microsoft Migration Manager and other suitable migration tools. Our engineers help transfer documents, preserve supported metadata, organize folder structures, and configure access permissions for efficient team collaboration.'
          },
          {
            question: 'What SLA response times do you guarantee for Microsoft 365 support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is Microsoft 365 support delivered remotely, on-site, or through a blended model?',
            answer: 'We provide flexible Microsoft 365 support according to your business requirements. Tenant administration, email configuration, application troubleshooting, and cloud security management can be completed through encrypted remote sessions. When physical device inspection or hardware assistance is required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business IT requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage Microsoft 365 support alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist Microsoft 365 administration, tenant management, email troubleshooting, security configuration, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to Microsoft 365 support? Are there long-term commitments?',
            answer: 'We provide flexible Microsoft 365 support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'email-support',
        name: 'Email Support',
        category: 'Software Support',
        categorySlug: 'software-support',
        metaTitle: 'Business Email Support Services UK | TechSteps',
        metaDescription: 'Get reliable business email support services UK businesses trust. TechSteps provides email security, migration, deliverability and mailbox management.',
        keywords: [
          'Business Email Support UK',
          'Business Email Management Services',
          'Email Support Services UK',
          'Managed Email Support UK',
          'Corporate Email Support',
          'Email Security Services UK',
          'Microsoft Exchange Email Support',
          'Outlook Support Services UK',
          'Business Email Migration Services',
          'Email Troubleshooting Services'
        ],
        shortDescription: 'Keep your business email systems secure, reliable, and accessible.',
        longDescription: 'Keep your business email systems secure, reliable, and accessible. TechSteps provides professional email support, configuring SPF, DKIM, and DMARC authentication, managing mailbox security, resolving delivery failures, and maintaining synchronization across Outlook, webmail, and mobile devices.',
        benefits: [
          'Improved email deliverability with correctly configured domain authentication',
          'Advanced protection against phishing, spoofing, and email-based fraud',
          'Reliable synchronization across desktops, browsers, and mobile devices',
          'Secure email archiving and retention to support business compliance'
        ],
        features: [
          'SPF, DKIM, and DMARC configuration and DNS authentication management',
          'Anti-spam filtering, phishing protection, and malicious link detection',
          'PST, IMAP, and legacy mailbox migration to cloud email platforms',
          'Automated email signatures, disclaimers, and mailbox configuration'
        ],
        sla: '99.99% email deliverability & hygiene SLA',
        scenariosHeading: 'When Email Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Business emails failing to reach customers or landing in spam folders',
            description: 'Investigating email delivery failures, reviewing SPF, DKIM, and DMARC records, and correcting domain authentication issues to improve sender reputation and message delivery.'
          },
          {
            number: '02',
            title: 'Outlook repeatedly requesting passwords or experiencing performance issues',
            description: 'Troubleshooting authentication errors, repairing <a href="/it-support/microsoft-365-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Outlook</a> profiles, clearing corrupted credentials, and resolving OST synchronization and application performance issues.'
          },
          {
            number: '03',
            title: 'Identifying phishing attempts or securing compromised business email accounts',
            description: 'Resetting compromised credentials, revoking active sessions, reviewing suspicious forwarding rules, and investigating mailbox activity to restore account security.'
          },
          {
            number: '04',
            title: 'Migrating business mailboxes from legacy platforms to Microsoft Exchange',
            description: 'Planning mailbox transfers, synchronizing existing email data, preserving supported folder structures, and coordinating MX record updates to minimize email service disruption.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Support request logged through the service portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Email Diagnostics',
            description: 'Qualified engineers investigate mail delivery failures, authentication errors, mailbox synchronization, and security issues through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Configuration & Resolution',
            description: 'Implementation of tested email settings, DNS authentication records, mailbox configurations, spam filtering, and required <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">security updates</a>.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'Test email delivery, mailbox synchronization, authentication results, security configuration checks, and post-service documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Email flow & domain authentication assessment',
            description: 'Review email headers, delivery reports, DNS records, and authentication policies to identify configuration problems and delivery failures.'
          },
          {
            title: 'Mailbox configuration & issue resolution',
            description: 'Repair email profiles, update mail routing settings, configure security filters, and resolve mailbox access and synchronization issues.'
          },
          {
            title: 'Email delivery & security verification',
            description: 'Send test messages to external email providers and verify SPF, DKIM, DMARC authentication, and secure mail transport configuration.'
          },
          {
            title: 'Security reporting & configuration documentation',
            description: 'Document troubleshooting activities, email authentication changes, and recommendations for improving mailbox security and retention policies.'
          }
        ],
        faqSubtitle: 'Find answers about our Business Email Support Services UK, email security processes, technical assistance, and nationwide engineering coverage.',
        faqs: [
          {
            question: "Why are our business emails going into customers' spam folders?",
            answer: 'This can happen due to missing or incorrectly configured SPF, DKIM, or DMARC records, poor sender reputation, or email content filtering. We investigate domain authentication, review delivery reports, and correct configuration issues to improve email deliverability and domain reputation.'
          },
          {
            question: 'What SLA response times do you guarantee for email support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is email support delivered remotely, on-site, or through a blended model?',
            answer: 'We provide flexible email support according to your business requirements. Mailbox configuration, email troubleshooting, security settings, and synchronization issues can be handled through encrypted remote sessions. When physical device inspection or hardware assistance is required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business email and IT requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage email support alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist mailbox administration, email security configuration, delivery troubleshooting, migration assistance, and Tier-2/Tier-3 technical support while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to email support? Are there long-term commitments?',
            answer: 'We provide flexible email support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      }
    ]
  },
  {
    id: 'network-support',
    name: 'Network Support',
    description: 'Corporate Wi-Fi 6, firewall security, managed switches, and low-latency LAN/WAN connectivity.',
    iconName: 'network',
    services: [
      {
        slug: 'network-troubleshooting',
        name: 'Network Troubleshooting',
        category: 'Network Support',
        categorySlug: 'network-support',
        metaTitle: 'Network Troubleshooting Services UK | TechSteps',
        metaDescription: 'Network Troubleshooting from TechSteps UK. Nationwide UK coverage. Trusted by UK businesses and public sector bodies. Full chain of custody on every job.',
        keywords: [
          'Network Troubleshooting UK',
          'Business Network Support Services',
          'Managed Network Support UK',
          'Network Diagnostic Services UK',
          'Network Connectivity Support',
          'IT Network Troubleshooting Services',
          'Network Performance Optimisation',
          'Wi-Fi Troubleshooting Services UK',
          'VPN Connectivity Support',
          'Router and Switch Troubleshooting'
        ],
        shortDescription: 'Restore reliable business connectivity with professional network troubleshooting services.',
        longDescription: 'Restore reliable business connectivity with professional network troubleshooting services. Techsteps identifies network faults, investigates connectivity failures, analyses traffic patterns, and resolves performance issues across business networks. Our engineers diagnose routers, switches, firewalls, and network infrastructure to maintain stable and efficient operations.',
        benefits: [
          'Quick identification of network faults and connectivity problems',
          'Reduced VoIP interruptions and improved video conferencing quality',
          'Detection of unauthorized devices and unusual network traffic',
          'Detailed network performance reports and infrastructure assessments'
        ],
        features: [
          'Network traffic analysis using Wireshark and packet inspection tools',
          'DNS resolution, gateway connectivity, and routing diagnostics',
          'Router, switch, and network interface configuration troubleshooting',
          'VLAN configuration, subnet conflicts, and network connectivity repairs'
        ],
        sla: '15-min emergency response & rapid packet-level triage',
        scenariosHeading: 'When Network Troubleshooting Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Office-wide internet connectivity failures disrupting business operations',
            description: 'Investigating ISP connectivity problems, router failures, gateway configuration errors, and <a href="/it-support/lan-wan-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">WAN interruptions</a> to restore reliable internet access.'
          },
          {
            number: '02',
            title: 'Unstable network connections affecting business applications and VoIP calls',
            description: 'Identifying packet loss, network congestion, switch configuration issues, and routing problems causing application interruptions and communication delays.'
          },
          {
            number: '03',
            title: 'Remote employees experiencing corporate VPN connectivity failures',
            description: 'Investigating VPN authentication errors, <a href="/it-support/router-firewall-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firewall restrictions</a>, certificate issues, and routing configurations to restore secure remote network access.'
          },
          {
            number: '04',
            title: 'IP address conflicts disrupting business devices and network services',
            description: 'Examining DHCP configurations, identifying duplicate IP addresses, correcting network settings, and assigning appropriate addresses to connected devices.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Support request logged through the service portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Network Diagnostics',
            description: 'Qualified engineers investigate connectivity failures, traffic congestion, hardware faults, and configuration issues through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Technical Resolution',
            description: 'Implementation of tested network configurations, routing corrections, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firmware updates</a>, and required hardware or connectivity repairs.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'Connectivity testing, network performance validation, user verification, and post-incident documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Network connectivity & infrastructure assessment',
            description: 'Review network topology, device configurations, traffic reports, and connectivity status to identify potential fault locations.'
          },
          {
            title: 'Targeted network fault resolution',
            description: 'Correct routing errors, adjust switch configurations, resolve IP conflicts, and restore affected network connections while minimising business disruption.'
          },
          {
            title: 'Network performance & connectivity testing',
            description: 'Evaluate bandwidth usage, connection stability, latency, packet loss, and network availability following troubleshooting activities.'
          },
          {
            title: 'Network incident reporting & recommendations',
            description: 'Document identified faults, corrective actions, and recommendations for improving network reliability, infrastructure performance, and security.'
          }
        ],
        faqSubtitle: 'Find answers about our Network Troubleshooting Services UK, network fault diagnosis, technical support, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'Can you troubleshoot issues with our Internet Service Provider (ISP)?',
            answer: 'Yes. We can coordinate with your ISP, including BT, Virgin Media, Vodafone, and Colt, to help identify external network faults and restore stable connectivity.'
          },
          {
            question: 'What SLA response times do you guarantee for network troubleshooting?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is network troubleshooting delivered remotely, on-site, or through a blended model?',
            answer: 'We provide flexible network troubleshooting according to your business requirements. Network diagnostics, configuration checks, connectivity testing, and software-related resolutions can be completed through encrypted remote sessions.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage network troubleshooting alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist network diagnostics, router and switch configuration, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to network troubleshooting? Are there long-term commitments?',
            answer: 'We provide flexible network troubleshooting and support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'wifi-support',
        name: 'Wi-Fi Support',
        category: 'Network Support',
        categorySlug: 'network-support',
        metaTitle: 'Wi-Fi Support Services UK | TechSteps',
        metaDescription: 'Wi-Fi Support from TechSteps UK. Get a fast, no-obligation quote. Trusted by UK businesses and public sector bodies. Full chain of custody on every job.',
        keywords: [
          'Business Wi-Fi Support UK',
          'Managed Wi-Fi Services UK',
          'Wireless Network Support UK',
          'Wi-Fi Troubleshooting Services',
          'Enterprise Wi-Fi Solutions UK',
          'Corporate Wireless Network Support',
          'Office Wi-Fi Installation Services',
          'Wi-Fi Network Configuration UK',
          'Wireless Connectivity Support',
          'Wi-Fi Security Services UK',
          'Wi-Fi Performance Optimisation',
          'Wireless Access Point Management'
        ],
        shortDescription: 'Maintain reliable wireless connectivity with professional Wi-Fi support services.',
        longDescription: 'Maintain reliable wireless connectivity with professional Wi-Fi support services. TechSteps identifies wireless coverage gaps, investigates dropped connections, and resolves network performance issues across business premises. Our engineers configure access points, optimise wireless settings, and secure business networks to support consistent connectivity.',
        benefits: [
          'Improved wireless coverage across offices and business premises',
          'Reduced connection drops during video calls and daily operations',
          'Secure guest Wi-Fi access separated from corporate networks',
          'Enhanced wireless security through WPA3 and enterprise authentication'
        ],
        features: [
          'Wireless site surveys and RF heat-map coverage assessments',
          'Wi-Fi channel optimisation, band steering, and access point configuration',
          'Rogue access point detection and wireless security monitoring',
          'Wireless access point installation and PoE switch compatibility checks'
        ],
        sla: '15-min emergency response & enterprise Wi-Fi uptime SLA',
        scenariosHeading: 'When Wi-Fi Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Poor wireless coverage in office meeting rooms or warehouse areas',
            description: 'Conducting wireless signal assessments, identifying interference sources, and adjusting access point placement and settings to improve coverage across business premises.'
          },
          {
            number: '02',
            title: 'Employees experiencing dropped Wi-Fi connections while moving around the office',
            description: 'Configuring wireless roaming settings, access point coordination, and signal thresholds to support smoother connections between different office areas.'
          },
          {
            number: '03',
            title: 'Busy workplaces experiencing slow Wi-Fi during meetings and peak hours',
            description: 'Optimising wireless channels, prioritising business applications, and managing connected devices to improve network performance in high-density environments.'
          },
          {
            number: '04',
            title: 'Guest wireless access creating security risks for internal business networks',
            description: 'Configuring separate guest networks, <a href="/it-support/lan-wan-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">VLAN segmentation</a>, client isolation, and secure access controls to protect corporate systems and connected devices.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Support request logged through the service portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Wireless Diagnostics',
            description: 'Qualified engineers investigate signal coverage, wireless interference, access point performance, and configuration issues through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Configuration & Resolution',
            description: 'Implementation of tested wireless settings, access point adjustments, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firmware updates</a>, and required hardware replacements to improve connectivity.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'Wireless coverage testing, connection stability checks, user verification, and post-service documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Wireless coverage & signal assessment',
            description: 'Review access point locations, signal strength, channel usage, and interference levels to identify wireless coverage gaps across your premises.'
          },
          {
            title: 'Wi-Fi configuration & optimization',
            description: 'Adjust wireless channels, access point settings, network security policies, and device connectivity configurations to improve performance and protection.'
          },
          {
            title: 'Wireless connectivity & roaming tests',
            description: 'Test signal coverage, connection stability, device access, and roaming performance across supported business areas following configuration changes.'
          },
          {
            title: 'Wi-Fi assessment reports & documentation',
            description: 'Document wireless coverage findings, access point configurations, security settings, and recommendations for maintaining reliable business connectivity.'
          }
        ],
        faqSubtitle: 'Find answers about our Wi-Fi Support Services UK, wireless network management, technical support processes, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'Why does our Wi-Fi disconnect when moving between office rooms?',
            answer: 'We investigate wireless coverage, adjust access point configurations, and optimize supported roaming features to help maintain stable connections when employees move around the workplace.'
          },
          {
            question: 'What SLA response times do you guarantee for Wi-Fi support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is Wi-Fi support delivered remotely, on-site, or through a blended model?',
            answer: 'Wireless configuration checks, access point administration, and software-related troubleshooting can be completed through encrypted remote sessions. When physical equipment inspections, access point installations, or cabling adjustments are required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business wireless network requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage Wi-Fi support alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing specialist wireless diagnostics, access point configuration, network security assistance, and Tier-2/Tier-3 technical support while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to Wi-Fi support? Are there long-term commitments?',
            answer: 'We provide flexible Wi-Fi support agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'router-firewall-support',
        name: 'Router & Firewall Support',
        category: 'Network Support',
        categorySlug: 'network-support',
        metaTitle: 'Router & Firewall Support Services UK | TechSteps',
        metaDescription: 'Router Firewall Support from TechSteps UK. Trusted by UK businesses and public sector bodies. Full chain of custody on every job. Contact our UK team.',
        keywords: [
          'Router Support Services UK',
          'Firewall Support Services UK',
          'Managed Firewall Services UK',
          'Business Firewall Management',
          'Network Security Support UK',
          'Enterprise Firewall Support',
          'Firewall Configuration Services',
          'Router Configuration Support',
          'VPN Configuration Support UK',
          'Firewall Monitoring Services UK'
        ],
        shortDescription: 'Protect your enterprise perimeter against unauthorised access, ransomware probes, and data exfiltration.',
        longDescription: 'Protect your enterprise perimeter against unauthorised access, ransomware probes, and data exfiltration. We configure, maintain, and audit Next-Generation Firewalls (Fortinet, Cisco Meraki, SonicWall, Sophos, and pfSense) with automated threat intelligence.',
        benefits: [
          'Strong perimeter protection conforming to Cyber Essentials Plus',
          'Secure, high-throughput encrypted VPNs for remote workers',
          'Real-time intrusion detection and botnet command stopping',
          'Regular security rule cleanups removing redundant legacy ports'
        ],
        features: [
          'Deep Packet Inspection (DPI) with SSL certificate decryption',
          'Dual-WAN automatic failover and load balancing',
          'Client-to-site WireGuard and OpenVPN configurations with MFA',
          'Content filtering, geo-blocking, and application bandwidth capping'
        ],
        sla: 'Proactive firewall security updates & 15-min response SLA',
        scenariosHeading: 'When Router & Firewall Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'New branch office seeking secure site-to-site VPN tunnel',
            description: 'Configuring redundant IPsec IKEv2 site-to-site tunnels with <a href="/it-support/lan-wan-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">BGP dynamic routing</a> and automatic failover.'
          },
          {
            number: '02',
            title: 'Firewall stopping important new business application or API',
            description: 'Evaluating deep packet inspection (DPI) logs, SSL inspection policies, and creating granular outbound rule exceptions.'
          },
          {
            number: '03',
            title: 'Cybersecurity audit demanding lockdown of open ports and vulnerabilities',
            description: 'Sealing insecure ports, disabling legacy TLS 1.0/1.1, enforcing IPS/IDS signatures, and setting geo-blocking.'
          },
          {
            number: '04',
            title: 'Primary ISP fiber line damaged by street roadworks',
            description: 'Instant automatic failover to secondary backup connection or 5G cellular gateway with zero session interruption.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Quick Review',
            description: 'Ticket raised via portal, phone hotline, or automated telemetry with priority SLA ranking.'
          },
          {
            step: 2,
            title: 'Diagnostic Analysis',
            description: 'Qualified engineers perform root-level inspections via secure remote session or field dispatch.'
          },
          {
            step: 3,
            title: 'Permanent Resolution',
            description: 'Implementation of proven configurations, component swaps, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firmware updates</a>, or patches.'
          },
          {
            step: 4,
            title: 'Verification & Close',
            description: 'User verification, automated telemetry audit, and post-incident documentation approval.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Policy audit & configuration backup',
            description: 'Export encrypted configuration archive and review existing NAT and firewall rule hierarchies.'
          },
          {
            title: 'Rule implementation & security hardening',
            description: 'Deploy authorised firewall rules, NAT bindings, or VPN configurations using least-privilege security principles.'
          },
          {
            title: 'Penetration & port verification',
            description: 'Execute port scan validation and rule verification tests from outside network to ensure no unexpected exposure.'
          },
          {
            title: 'Security changelog approval',
            description: 'Register rule justifications, ticket references, and configuration backups in security compliance repository.'
          }
        ],
        faqSubtitle: 'Everything you need to know about our Router & Firewall Support SLA guarantees, engineering workflows, and UK-wide service coverage.',
        faqs: [
          {
            question: 'Which firewall brands do you manage?',
            answer: 'We support all major enterprise firewall platforms including Fortinet FortiGate, Cisco Meraki, Sophos XGS, SonicWall, WatchGuard, and DrayTek.'
          },
          {
            question: 'What SLA response times do you guarantee for & firewall support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is router & firewall support delivered remotely, on site or as a blended model?',
            answer: 'We deliver this service flexibly according to the nature of the requirement. Diagnostics, configuration, and software resolutions happen instantly via encrypted remote sessions. When physical component swaps, rack installations, or cabling adjustments are needed, our UK field engineers dispatch directly to your office.'
          },
          {
            question: 'Which regions across the uk are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering fleet provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, guaranteeing prompt on-site arrival.'
          },
          {
            question: 'How does Techsteps protect company data during technical support sessions?',
            answer: 'All remote sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under certified ISO 27001 and Cyber Essentials Plus information security management systems, maintaining tamper-evident audit logs of every system interaction.'
          },
          {
            question: 'Can you co-manage router & firewall support ? are there long-term tie -ins?',
            answer: 'Yes. We frequently work under a co-managed IT framework, acting as specialized Tier-2/Tier-3 escalations, infrastructure architects, or out-of-hours coverage for internal IT directors, while leaving day-to-day internal administration with your team.'
          },
          {
            question: 'What contract terms apply to router & firewall support? Are there long-term tie-ins?',
            answer: 'We believe in transparent, value-led partnerships without restrictive long-term lock-ins. You can engage us through flexible rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How do our staff log support tickets and track resolution status?',
            answer: 'Employees can log tickets 24/7 via our branded self-service web portal, phone our dedicated UK engineer dispatch desk (+44 1784 640216), email our helpdesk, or benefit from automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'lan-wan-support',
        metaTitle: 'LAN & WAN Support Services UK | TechSteps',
        metaDescription: 'Improve business connectivity with LAN & WAN Support Services UK. TechSteps manages network infrastructure, VLANs, switching, routing and SD-WAN.',
        keywords: [
          'LAN Support Services UK',
          'WAN Support Services UK',
          'Managed LAN and WAN Services',
          'Business Network Support UK',
          'Enterprise Network Support UK',
          'LAN Network Management Services',
          'WAN Network Management UK',
          'SD-WAN Support Services UK',
          'Network Switching and Routing Support',
          'VLAN Configuration Services UK',
          'Multi-Site Network Support UK',
          'Network Infrastructure Management UK'
        ],
        name: 'LAN & WAN Support',
        category: 'Network Support',
        categorySlug: 'network-support',
        shortDescription: 'Reliable LAN & WAN support, network infrastructure management, VLANs, switching, routing and SD-WAN.',
        longDescription: 'Build a reliable business network with professional LAN & WAN Support Services UK. TechSteps configures and maintains local and wide area networks, including secure VLAN segmentation, managed switches, resilient connections, and SD-WAN routing.',
        benefits: [
          'Separates corporate, guest, IoT, and voice traffic for better network security',
          'Improves network resilience through redundant switching configurations',
          'Maintains connectivity with secondary WAN and broadband failover',
          'Prioritises business applications and VoIP traffic through Quality of Service (QoS)'
        ],
        features: [
          'Layer 2 and Layer 3 managed switch configuration and support',
          'VLAN 802.1Q tagging, inter-VLAN routing, and access control lists (ACLs)',
          'SD-WAN routing, multi-site connectivity, and WAN link management',
          'SFP and SFP+ fibre uplink configuration and connectivity troubleshooting'
        ],
        sla: 'Guaranteed 15-Minute Response SLA',
        scenariosHeading: 'When LAN & WAN Support Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Connecting multiple UK offices through a centrally managed WAN',
            description: 'Configuring SD-WAN routing to prioritize voice, ERP, and business application traffic across available broadband connections and leased lines.'
          },
          {
            number: '02',
            title: 'Network switch failure disrupting connectivity across office departments',
            description: 'Investigating switch stack issues, restoring <a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">network connectivity</a>, checking configuration backups, and verifying link aggregation and port-channel settings.'
          },
          {
            number: '03',
            title: 'Incorrect VLAN settings interrupting business phones and network access',
            description: 'Reviewing 802.1Q trunk configurations, voice VLAN assignments, and switch port settings to restore communication between VoIP devices and PBX systems.'
          },
          {
            number: '04',
            title: 'Unstable fibre uplinks affecting communication between network racks',
            description: 'Checking optical connections, measuring signal levels, inspecting SFP+ transceivers, and resolving physical link issues affecting network performance.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Network support requests are recorded through the service portal, telephone helpdesk, or monitoring system, with priority classification based on business impact.'
          },
          {
            step: 2,
            title: 'Network Diagnostic Analysis',
            description: 'Qualified engineers investigate connectivity faults, switch configurations, routing issues, and WAN performance through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Network Configuration & Resolution',
            description: 'Implementation of approved VLAN changes, routing configurations, switch replacements, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firmware updates</a>, and connectivity improvements.'
          },
          {
            step: 4,
            title: 'Verification & Documentation',
            description: 'Engineers verify network connectivity, review routing and switching performance, confirm service restoration, and document completed work.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Physical & logical network assessment',
            description: 'Review <a href="/it-support/hardware-installation-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">network cabling</a>, fibre links, VLAN assignments, switch configurations, routing paths, and WAN connectivity across supported locations.'
          },
          {
            title: 'Switching, routing & configuration',
            description: 'Configure approved VLANs, routing policies, STP settings, and LACP port channels to support reliable communication between network devices.'
          },
          {
            title: 'Network performance & failover testing',
            description: 'Check network throughput, link stability, routing behaviour, and secondary connection failover to verify connectivity under agreed test conditions.'
          },
          {
            title: 'Network diagrams & configuration records',
            description: 'Provide updated network diagrams, VLAN schedules, device configurations, and rack port mapping records to support future maintenance.'
          }
        ],
        faqSubtitle: 'Find answers about our LAN & WAN Support Services UK, network configuration processes, technical support arrangements, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'What is SD-WAN and how does it help multi-site businesses?',
            answer: 'SD-WAN manages network traffic across multiple internet connections, such as leased lines, broadband, and 5G links. It can prioritize business applications, select suitable network paths, and redirect traffic when a connection becomes unavailable.'
          },
          {
            question: 'What SLA response times do you guarantee for LAN & WAN Support?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is LAN & WAN support delivered remotely, on-site, or through a blended model?',
            answer: 'We deliver support according to your network requirements. Configuration reviews, routing changes, connectivity diagnostics, and software-related troubleshooting can be handled through encrypted remote sessions.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland to support on-site network engineering requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities and system access.'
          },
          {
            question: 'Can you co-manage LAN & WAN support alongside our internal IT team?',
            answer: 'Yes. Our engineers can provide network configuration assistance, connectivity troubleshooting, infrastructure reviews, and Tier-2/Tier-3 escalation while your internal team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to LAN & WAN Support? Are there long-term commitments?',
            answer: 'We offer flexible support arrangements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with agreed service coverage and fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), or email our helpdesk.'
          }
        ]
      }
    ]
  },
  {
    id: 'managed-it-support',
    name: 'Managed IT Support',
    description: 'Proactive 24/7 monitoring, automated vulnerability patching, and predictable IT AMC contracts.',
    iconName: 'managed',
    services: [
      {
        slug: 'proactive-it-maintenance',
        name: 'Proactive IT Maintenance',
        category: 'Managed IT Support',
        categorySlug: 'managed-it-support',
        metaTitle: 'Proactive IT Maintenance Services UK | TechSteps',
        metaDescription: 'Proactive IT Maintenance from TechSteps UK. Clear reporting and certification. Trusted by UK businesses and public sector bodies. Book your service today.',
        keywords: [
          'Proactive IT Maintenance UK',
          'Managed IT Maintenance Services UK',
          'Preventive IT Maintenance Services',
          'Business IT Maintenance UK',
          'IT System Maintenance Services',
          'Server Maintenance Services UK',
          'Workstation Maintenance Support',
          'IT Infrastructure Maintenance UK',
          'Scheduled IT Maintenance Services',
          'Remote IT Maintenance Support',
          'IT Health Check Services UK'
        ],
        shortDescription: 'Prevent system failures before they disrupt your business operations.',
        longDescription: 'Prevent system failures before they disrupt your business operations. Our Proactive IT Maintenance service monitors and maintains your IT infrastructure through regular system health checks, software updates, disk optimization, security reviews, and backup verification.',
        benefits: [
          'Reduce unexpected workstation and server downtime',
          'Improve hardware performance and extend equipment lifespan',
          'Verify backup reliability and support business recovery',
          'Maintain predictable IT maintenance costs and budgets'
        ],
        features: [
          'Automated daily disk health, system performance, and SMART status checks',
          'Operating system updates, software patching, and database maintenance',
          'Scheduled backup verification and test restores from cloud and NAS repositories',
          'Monthly IT health reports, performance reviews, and capacity planning'
        ],
        sla: 'Daily automated preventive sweeps & 15-min response SLA',
        scenariosHeading: 'When Proactive IT Maintenance Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Early signs of hard drive failure on a critical business server',
            description: 'Monitoring SMART warnings, disk health, and performance indicators to identify potential drive failures early and arrange replacement before business operations are affected.'
          },
          {
            number: '02',
            title: 'Workstations slowing down because of temporary files and unused software',
            description: 'Performing scheduled disk cleanups, removing unnecessary files, reviewing startup applications, and optimizing workstation performance across the company.'
          },
          {
            number: '03',
            title: 'Remote employee devices missing important security updates',
            description: 'Monitoring endpoint update status, identifying outdated antivirus definitions, and applying required security updates to help maintain Cyber Essentials compliance.'
          },
          {
            number: '04',
            title: 'Unpatched systems increasing security risks outside office hours',
            description: 'Scheduling critical Microsoft and third-party <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">software patches</a> during approved maintenance windows, followed by system checks and rollback procedures where required.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Maintenance request logged through the portal, phone hotline, or automated monitoring with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'System Health Analysis',
            description: 'Qualified engineers review system performance, hardware health, security updates, backup status, and potential risks through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Planned Maintenance',
            description: 'Implementation of approved software updates, disk cleanups, configuration changes, firmware updates, and required maintenance activities.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'System performance checks, backup verification, user confirmation, and post-maintenance documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Initial system health assessment',
            description: 'Review workstations and servers for missing security updates, hardware health warnings, performance issues, and configuration changes requiring attention.'
          },
          {
            title: 'Scheduled maintenance execution',
            description: 'Perform approved disk cleanups, software updates, firmware maintenance, and system optimisation during agreed maintenance windows.'
          },
          {
            title: 'System performance & service verification',
            description: 'Confirm that system services, antivirus updates, <a href="/it-support/it-monitoring" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">monitoring agents</a>, and backup processes are operating correctly following scheduled maintenance.'
          },
          {
            title: 'IT maintenance report',
            description: 'Provide monthly reports covering completed maintenance, patch status, identified risks, system performance, and recommendations for future improvements.'
          }
        ],
        faqSubtitle: 'Find answers about our Proactive IT Maintenance Services UK, preventive maintenance schedules, technical support processes, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'How does proactive maintenance save our business money?',
            answer: 'Proactive maintenance helps identify hardware wear, outdated software, storage issues, and security vulnerabilities before they develop into major problems. Resolving these issues early can reduce unexpected downtime, avoid emergency repair costs, and help employees maintain productivity.'
          },
          {
            question: 'What SLA response times do you guarantee for proactive IT maintenance?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is proactive IT maintenance delivered remotely, on-site, or through a blended model?',
            answer: 'We deliver this service flexibly according to your business requirements. System monitoring, software updates, configuration checks, and routine maintenance can be completed through encrypted remote sessions. When physical equipment inspections, hardware replacements, or infrastructure maintenance are required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business IT maintenance requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorisation and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage proactive IT maintenance alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing scheduled maintenance, system health checks, patch management, infrastructure monitoring, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to proactive IT maintenance? Are there long-term commitments?',
            answer: 'We provide flexible IT maintenance agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customised Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'it-monitoring',
        name: 'IT Monitoring',
        category: 'Managed IT Support',
        categorySlug: 'managed-it-support',
        metaTitle: 'IT Monitoring Services UK | TechSteps',
        metaDescription: 'IT Monitoring from TechSteps UK. Get a fast, no-obligation quote. Trusted by UK businesses and public sector bodies. Full chain of custody on every job.',
        keywords: [
          'IT Monitoring UK',
          'Managed IT Monitoring Services UK',
          '24/7 IT Monitoring Services',
          'Network Monitoring Services UK',
          'Server Monitoring Services UK',
          'Remote IT Monitoring UK',
          'Infrastructure Monitoring Services',
          'Endpoint Monitoring Services UK',
          'Business IT Monitoring Solutions',
          'IT Performance Monitoring',
          'Proactive Network Monitoring',
          'Cloud Infrastructure Monitoring UK'
        ],
        shortDescription: 'Keep your business systems performing reliably with professional IT monitoring services.',
        longDescription: 'Keep your business systems performing reliably with professional IT monitoring services. Our Network Operations Centre (NOC) monitors endpoints, servers, firewalls, networks, and cloud services around the clock. When a critical service fails, resource usage increases, or unusual activity appears.',
        benefits: [
          'Early alerts before minor IT issues develop into outages',
          'Continuous infrastructure monitoring outside business hours',
          'Detailed historical performance data for audits and reporting',
          'Automated alerts and remediation to support faster recovery'
        ],
        features: [
          'CPU, memory, disk usage, and storage performance monitoring',
          'Windows service, application, and server availability monitoring',
          'SSL certificate expiry alerts and renewal status tracking',
          'Network connectivity, website, and application availability checks'
        ],
        sla: '24/7/365 Continuous Telemetry & 15-Min Response',
        scenariosHeading: 'When 24/7 IT Monitoring Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Server resource usage increasing and affecting business applications',
            description: 'Automated monitoring identifies unusual CPU and memory usage; engineers investigate the cause and restore normal performance before users experience disruption.'
          },
          {
            number: '02',
            title: 'Unusual file activity creating potential network security risks',
            description: 'Monitoring identifies unexpected file changes and suspicious endpoint activity; alerts notify engineers to investigate and apply appropriate security measures.'
          },
          {
            number: '03',
            title: 'Scheduled backup jobs failing without notifying internal IT staff',
            description: 'Automated monitoring identifies missed backup tasks; engineers investigate service errors and arrange backup recovery checks before business operations resume.'
          },
          {
            number: '04',
            title: 'Network connectivity deteriorating before a complete service outage',
            description: 'Continuous <a href="/it-support/network-troubleshooting" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">network monitoring</a> identifies rising latency, packet loss, and connection failures; engineers investigate potential faults and coordinate with the ISP when required.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Monitoring request logged through the portal, phone hotline, or service desk with priority-based SLA classification.'
          },
          {
            step: 2,
            title: 'Monitoring Configuration',
            description: 'Qualified engineers assess infrastructure requirements and configure monitoring agents, alert thresholds, and service checks through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Alert Investigation & Resolution',
            description: 'Review of system alerts, performance issues, connectivity faults, and service failures, followed by approved configuration changes or remediation.'
          },
          {
            step: 4,
            title: 'Verification & Completion',
            description: 'Monitoring validation, alert testing, service availability checks, and post-incident documentation sign-off.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Monitoring agent deployment',
            description: 'Install approved monitoring agents across endpoints, servers, <a href="/it-support/router-firewall-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">firewalls</a>, and supported cloud services to collect system health and performance information.'
          },
          {
            title: 'Alert configuration & threshold management',
            description: 'Configure suitable monitoring thresholds, notification rules, and priority alerts to reduce unnecessary notifications and highlight critical infrastructure issues.'
          },
          {
            title: 'Continuous monitoring & engineer response',
            description: 'Maintain ongoing infrastructure monitoring with automated alerts and engineer investigation to identify service interruptions and potential performance problems.'
          },
          {
            title: 'Monthly monitoring & availability reports',
            description: 'Provide monthly reports covering server availability, network performance, system alerts, and incident resolution activity.'
          }
        ],
        faqSubtitle: 'Find answers about our IT Monitoring Services UK, monitoring processes, technical support arrangements, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'Will monitoring software slow down our staff computers?',
            answer: 'No. We use lightweight monitoring agents designed to collect essential system information with minimal impact on device performance.'
          },
          {
            question: 'What SLA response times do you guarantee for IT monitoring?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Is IT monitoring delivered remotely, on-site, or through a blended model?',
            answer: 'We deliver this service flexibly according to your business requirements. When physical equipment inspections, hardware replacements, or infrastructure checks are required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, supporting business IT monitoring requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote support sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities.'
          },
          {
            question: 'Can you co-manage IT monitoring alongside our internal IT team?',
            answer: 'Yes. We work alongside internal IT departments through co-managed IT support, providing infrastructure monitoring, alert management, performance reporting, and Tier-2/Tier-3 technical assistance while your team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to IT monitoring? Are there long-term commitments?',
            answer: 'We provide flexible IT monitoring agreements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), email our helpdesk, or use automated telemetry alerts generated by our remote monitoring agents.'
          }
        ]
      },
      {
        slug: 'patch-management',
        name: 'Patch Management',
        category: 'Managed IT Support',
        categorySlug: 'managed-it-support',
        metaTitle: 'Patch Management Services UK | TechSteps',
        metaDescription: 'Patch Management from TechSteps UK. Certified, secure and fully audited. Trusted by UK businesses and public sector bodies. Speak to our UK team today.',
        keywords: [
          'Managed Patch Management Services UK',
          'Business Patch Management UK',
          'Windows Patch Management Services',
          'Automated Patch Management UK',
          'Third-Party Software Patching',
          'Server Patch Management UK',
          'Software Update Management UK',
          'IT Security Patch Management',
          'Vulnerability and Patch Management',
          'Endpoint Patch Management Services',
          'Microsoft Patch Management UK',
          'Patch Compliance Management'
        ],
        shortDescription: 'Keep business systems secure and up to date with professional Patch Management Services UK.',
        longDescription: 'Keep business systems secure and up to date with professional Patch Management Services UK. It manages operating system and software updates through controlled testing, pilot deployments, and planned rollouts. Our structured approach helps to reduce disruption across your IT environment.',
        benefits: [
          'Reduce exposure to known software vulnerabilities and security threats',
          'Maintain patch compliance across business devices and servers',
          'Schedule updates outside working hours to minimize disruption',
          'Manage Microsoft and third-party application updates centrally'
        ],
        features: [
          'Staged patch deployment through testing, pilot, and production groups',
          'Automated updates for supported third-party business applications',
          'Controlled reboot schedules based on departmental working hours',
          'Patch compliance dashboards showing device update and installation status'
        ],
        sla: 'Enterprise Patch Governance & Out-of-Hours Deployment',
        scenariosHeading: 'When Patch Management Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Critical security vulnerability identified in a Windows operating system',
            description: 'Reviewing the vendor security update, testing it on selected devices, and prioritizing deployment across affected systems to reduce exposure to the vulnerability.'
          },
          {
            number: '02',
            title: 'Business applications running outdated versions across employee devices',
            description: 'Managing updates for applications such as Chrome, Zoom, and Adobe through <a href="/it-support/software-installation" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">centralized deployment</a>, reducing reliance on individual users to install updates.'
          },
          {
            number: '03',
            title: 'Software update causing compatibility issues on specific business devices',
            description: 'Testing updates across pilot devices to identify potential conflicts, pausing wider deployment where necessary, and investigating compatibility before proceeding.'
          },
          {
            number: '04',
            title: 'Preparing patch records for a Cyber Essentials Plus assessment',
            description: 'Reviewing device patch status and generating reports to help demonstrate update activity, identify outstanding vulnerabilities, and support compliance assessments.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Patch requirements are recorded through the service portal, telephone helpdesk, or monitoring system, with updates prioritized according to business and security needs.'
          },
          {
            step: 2,
            title: 'Patch Testing & Analysis',
            description: 'Qualified engineers review available updates, assess application dependencies, and test selected patches on pilot devices through controlled deployment groups.'
          },
          {
            step: 3,
            title: 'Staged Patch Deployment',
            description: 'Approved updates are deployed across agreed device groups, with scheduled installations, reboot notifications, and monitoring for potential issues.'
          },
          {
            step: 4,
            title: 'Verification & Reporting',
            description: 'Engineers review installation logs, confirm update status across endpoints, and provide patch compliance documentation to confirm successful deployment.'
          }
        ],
        scopeHeading: 'How TechSteps Manages Patch Workflows',
        scopeItems: [
          {
            title: 'Pre-Work: Scoping & Assessment',
            description: 'Initial scoping, asset inventory review, patch compatibility assessment, and change window scheduling before deployment begins.'
          },
          {
            title: 'Active: Staged Deployment',
            description: 'Staged deployment across pilot and production groups, background installation, reboot management, and real-time failure alerting.'
          },
          {
            title: 'Post-Work: Verification & Updates',
            description: 'Installation verification, error investigation, roll-back assistance where needed, and compliance dashboard updates.'
          },
          {
            title: 'Support: Ongoing Monitoring',
            description: 'Ongoing <a href="/it-support/it-monitoring" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">patch monitoring</a>, monthly security review, vendor bulletin analysis, and audit documentation generation.'
          }
        ],
        faqs: [
          {
            question: 'How do you prevent software updates from causing issues across our business systems?',
            answer: 'We use a structured patch deployment process that includes vendor release evaluation, compatibility checks, and testing across pilot device groups before wider rollout. If unexpected issues are identified during testing, deployment can be paused to allow further investigation.'
          },
          {
            question: 'Will software updates require systems to restart during normal business hours?',
            answer: 'Patch schedules and system reboots are planned in coordination with your business operations. Updates and necessary restarts are typically scheduled outside working hours, during maintenance windows, or with advance notifications to minimize disruption to users.'
          },
          {
            question: 'Can you manage updates for third-party business software as well as operating systems?',
            answer: 'Yes. Alongside Windows operating system updates, we can manage patch deployment for supported third-party applications including web browsers (Chrome, Edge), productivity tools, PDF readers, and communication platforms (Teams, Zoom).'
          },
          {
            question: 'Is patch management handled remotely or does an engineer need to visit our office?',
            answer: 'Patch management is primarily delivered remotely using centralized management tools configured to your business requirements. Patch reviews, software updates, deployment configuration, and troubleshooting can generally be completed through encrypted remote sessions.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our certified field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland to support on-site technical requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities and system access.'
          },
          {
            question: 'Can you co-manage patch management alongside our internal IT team?',
            answer: 'Yes. Our engineers can assist with patch testing, deployment schedules, update monitoring, failed installation investigation, and Tier-2/Tier-3 escalation while your internal team retains control of daily IT operations.'
          },
          {
            question: 'What contract terms apply to patch management? Are there long-term commitments?',
            answer: 'We offer flexible support arrangements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with agreed service coverage and fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), or email our helpdesk.'
          }
        ]
      },
      {
        slug: 'it-amc-services',
        name: 'IT AMC Services',
        category: 'Managed IT Support',
        categorySlug: 'managed-it-support',
        metaTitle: 'IT AMC Services UK | Annual IT Support Contracts',
        metaDescription: 'IT AMC Services from TechSteps UK. Request a free quote today. Trusted by UK businesses and public sector bodies. Certified, secure and fully audited.',
        keywords: [
          'Annual Maintenance Contract Services UK',
          'IT Annual Maintenance Contracts UK',
          'Managed IT Support Contracts UK',
          'Business IT Support AMC',
          'IT Maintenance Contracts UK',
          'Annual IT Support Services UK',
          'Outsourced IT Support Contracts',
          'Managed IT Services Agreement',
          'IT Support Retainer Services UK',
          'Corporate IT Maintenance Services',
          'IT Infrastructure Support Contracts',
          'IT AMC Providers UK'
        ],
        shortDescription: 'Gain reliable, long-term IT support with TechSteps IT AMC Services UK.',
        longDescription: 'Gain reliable, long-term IT support with TechSteps IT AMC Services UK. Our Annual Maintenance Contracts bring together remote and on-site technical support, dedicated Technical Account Managers, agreed response times, and planned IT reviews under one clear service agreement.',
        benefits: [
          'Predictable monthly IT expenditure with clearly agreed service costs',
          'Dedicated UK Technical Account Manager familiar with your infrastructure',
          'Regular technology reviews and practical IT improvement roadmaps',
          'Access to hardware procurement and certified IT asset disposal services'
        ],
        features: [
          'Remote helpdesk and telephone support for employees',
          'Planned on-site maintenance and infrastructure inspections',
          'Disaster recovery planning, backup reviews, and security assessments',
          'Management reporting on support tickets, service performance, and resolutions'
        ],
        sla: 'Comprehensive SLA with guaranteed response tiers',
        scenariosHeading: 'When an IT AMC Agreement Makes a Difference',
        scenarios: [
          {
            number: '01',
            title: 'Managing IT costs through a predictable monthly support agreement',
            description: 'Combining <a href="/it-support/remote-it-support" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">remote troubleshooting</a>, on-site engineer visits, and scheduled maintenance into an agreed monthly contract to help control unexpected support expenditure.'
          },
          {
            number: '02',
            title: 'Meeting critical response targets with a dedicated Account Manager',
            description: 'Providing a clear escalation route and a named technical contact who understands your network infrastructure, business requirements, and internal IT processes.'
          },
          {
            number: '03',
            title: 'Planning technology improvements through regular business reviews',
            description: 'Reviewing hardware lifecycles, upcoming infrastructure changes, and cybersecurity requirements to align IT investment with your business objectives.'
          },
          {
            number: '04',
            title: 'Maintaining IT support during employee holidays and absences',
            description: 'Providing additional engineering support and service continuity when your internal IT staff are unavailable, helping employees continue their daily work.'
          }
        ],
        workflowSteps: [
          {
            step: 1,
            title: 'Initial Assessment',
            description: 'Your support requirements are recorded through our service portal, telephone helpdesk, or agreed monitoring system, with appropriate priority classification.'
          },
          {
            step: 2,
            title: 'Infrastructure Review',
            description: 'Qualified engineers assess your hardware, software, network environment, backup arrangements, and support requirements through secure remote sessions or on-site visits.'
          },
          {
            step: 3,
            title: 'Planned Support & Maintenance',
            description: 'Delivery of agreed technical support, system updates, configuration changes, preventive maintenance, and approved hardware replacements.'
          },
          {
            step: 4,
            title: 'Service Verification & Reporting',
            description: 'Confirmation of completed work, service checks, ticket documentation, and reporting to help maintain visibility of ongoing IT support.'
          }
        ],
        scopeHeading: "Know What's Covered Before Work Begins",
        scopeItems: [
          {
            title: 'Contract onboarding & infrastructure assessment',
            description: 'Review of supported assets, network configurations, software requirements, existing licences, and security arrangements before the service agreement begins.'
          },
          {
            title: 'Agreed Service Level Agreement (SLA)',
            description: 'Clear contractual terms covering critical response targets, support availability, on-site attendance arrangements, and priority-based ticket handling.'
          },
          {
            title: 'Ongoing support & preventive maintenance',
            description: 'Delivery of day-to-day helpdesk assistance, agreed system maintenance, <a href="/it-support/patch-management" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">software patching</a>, and scheduled on-site support throughout the contract.'
          },
          {
            title: 'Quarterly management reporting & reviews',
            description: 'Regular reviews of infrastructure performance, support ticket trends, completed maintenance, and recommended technology improvements and budgets.'
          }
        ],
        faqSubtitle: 'Find answers about our IT AMC Services UK, Annual Maintenance Contract options, SLA commitments, technical support processes, and nationwide engineering coverage.',
        faqs: [
          {
            question: 'What is included in an IT AMC contract?',
            answer: 'Our IT AMC contracts can include remote helpdesk support, proactive monitoring, patch management, antivirus and endpoint protection support, scheduled on-site engineer visits, backup reviews, and IT planning.'
          },
          {
            question: 'Can an AMC contract be customized for our specific company size?',
            answer: 'Yes. We tailor IT AMC agreements according to your employee numbers, supported devices, server infrastructure, business locations, and required support hours.'
          },
          {
            question: 'What SLA response times do you guarantee for IT AMC Services?',
            answer: 'We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.'
          },
          {
            question: 'Are IT AMC Services delivered remotely, on-site, or through a blended model?',
            answer: 'We deliver support according to the nature of your requirements. Diagnostics, configuration, and software-related issues can be handled through encrypted remote sessions. When hardware replacements, equipment installations, or physical infrastructure work is required, our UK field engineers can attend your workplace.'
          },
          {
            question: 'Which regions across the UK are covered for on-site engineering dispatch?',
            answer: 'Our field engineering team provides coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland to support on-site IT maintenance and technical service requirements.'
          },
          {
            question: 'How does TechSteps protect company data during technical support sessions?',
            answer: 'All remote sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under ISO 27001 and Cyber Essentials Plus information security standards, maintaining secure audit logs of technical activities and system access.'
          },
          {
            question: 'Can you co-manage IT AMC Services alongside our internal IT team?',
            answer: 'Yes. Our engineers can provide specialist Tier-2 and Tier-3 escalation, infrastructure support, planned maintenance, and out-of-hours assistance while your internal team retains responsibility for its daily IT operations.'
          },
          {
            question: 'What contract terms apply to IT AMC Services? Are there long-term commitments?',
            answer: 'We offer flexible support arrangements without restrictive long-term commitments. Businesses can engage us through rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts with agreed service coverage and fixed fees.'
          },
          {
            question: 'How can our staff log support tickets and track resolution status?',
            answer: 'Employees can submit support requests 24/7 through our branded self-service web portal, contact our dedicated UK engineering support desk (+44 1784 640216), or email our helpdesk. Tickets can be tracked through the support process, with automated monitoring alerts available where agreed.'
          }
        ]
      }
    ]
  }
];

export const allITSubServices: ITSubService[] = itSupportCategories.flatMap((c) => c.services);

export function getITServiceBySlug(slug: string): ITSubService | undefined {
  return allITSubServices.find((s) => s.slug === slug);
}

export function getITServiceExpandedFaqs(service: ITSubService): { question: string; answer: string; answerIsHtml?: boolean }[] {
  const specificFaqs = service.faqs || [];
  if (specificFaqs.length >= 8) {
    return specificFaqs;
  }

  const linksAnnualMaintenanceContracts = service.slug === 'it-troubleshooting'
    || service.slug === 'it-infrastructure-support';
  const commonEnterpriseFaqs = [
    {
      question: `What SLA response times do you guarantee for ${service.name}?`,
      answer: `We provide a guaranteed 15-minute response SLA for critical Priority-1 incidents affecting business operations. Qualified Tier-2 and Tier-3 engineers begin active troubleshooting immediately upon ticket logging. Routine requests and user guidance are acknowledged within 1 to 2 business hours.`
    },
    {
      question: `Is ${service.name} delivered remotely, on-site, or as a blended model?`,
      answer: `We deliver this service flexibly according to the nature of the requirement. Diagnostics, configuration, and software resolutions happen instantly via encrypted remote sessions. When physical component swaps, rack installations, or cabling adjustments are needed, our UK field engineers dispatch directly to your office.`
    },
    {
      question: `Which regions across the UK are covered for on-site engineering dispatch?`,
      answer: `Our certified field engineering fleet provides nationwide coverage across mainland UK. We maintain regional dispatch hubs across Greater London, the South East, Midlands, North West, Yorkshire, the South West, Wales, and Scotland, guaranteeing prompt on-site arrival.`
    },
    {
      question: `How does TechSteps protect company data during technical support sessions?`,
      answer: `All remote sessions require explicit end-user authorization and use end-to-end AES 256-bit encryption. TechSteps operates under certified ISO 27001 and Cyber Essentials Plus information security management systems, maintaining tamper-evident audit logs of every system interaction.`
    },
    {
      question: `Can you co-manage ${service.name} alongside our internal IT team?`,
      answer: `Yes. We frequently work under a co-managed IT framework, acting as specialized Tier-2/Tier-3 escalations, infrastructure architects, or out-of-hours coverage for internal IT directors, while leaving day-to-day internal administration with your team.`
    },
    {
      question: `What contract terms apply to ${service.name}? Are there long-term tie-ins?`,
      answer: linksAnnualMaintenanceContracts
        ? 'We believe in transparent, value-led partnerships without restrictive long-term lock-ins. You can engage us through flexible rolling monthly support agreements, prepaid engineer credit blocks, or customized <a href="/it-support/it-amc-services" class="font-semibold text-[#146B5C] no-underline hover:underline decoration-2 underline-offset-4 hover:text-[#0F623A] transition-colors">Annual Maintenance Contracts</a> (AMC) with fixed fees.'
        : `We believe in transparent, value-led partnerships without restrictive long-term lock-ins. You can engage us through flexible rolling monthly support agreements, prepaid engineer credit blocks, or customized Annual Maintenance Contracts (AMC) with fixed fees.`,
      answerIsHtml: linksAnnualMaintenanceContracts
    },
    {
      question: `How do our staff log support tickets and track resolution status?`,
      answer: `Employees can log tickets 24/7 via our branded self-service web portal, phone our dedicated UK engineer dispatch desk (+44 1784 640216), email our helpdesk, or benefit from automated telemetry alerts generated by our remote monitoring agents.`
    }
  ];

  const result = [...specificFaqs];
  for (const faq of commonEnterpriseFaqs) {
    if (!result.some((f) => f.question.toLowerCase() === faq.question.toLowerCase())) {
      result.push(faq);
    }
    if (result.length >= 10) break;
  }

  return result;
}
