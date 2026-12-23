"use client"

import Image from "next/image"
import { Box, Container, Heading, Text, Flex, Grid, GridItem, SimpleGrid, Link as ChakraLink } from "@chakra-ui/react"
import { FaArrowRight, FaBolt, FaBuilding, FaChartLine, FaCheckCircle, FaClipboardList, FaCompass, FaLeaf, FaUsers } from "react-icons/fa"
import { CtaBanner, PageHero, Reveal, SECTION_PY, Tag } from "@/components/ui"

const allProjects = [
  {
    id: 1,
    icon: FaChartLine,
    category: 'M&E / Data Systems',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'AFSF Monitoring & Evaluation Platform',
    subtitle: 'CAADP-Aligned Commitment Tracking — AFS Forum',
    description:
      'A full-stack M&E platform for the African Food Systems Forum, tracking commitments, CAADP-aligned indicators, and results across 65+ partner organisations. The public-facing commitment tracker — used by 5,000+ visitors — includes a live implementation-status dashboard, filterable commitment explorer, and per-commitment detail pages with progress timelines and strategic-objective alignment. Also powers an internal operations suite (budgets, inventory, purchase requests) and partnership/waiver management dashboards for AFSF staff.',
    stats: [
      { value: '65+', label: 'Partner Organisations' },
      { value: '5,000+', label: 'Public Visitors' },
      { value: '<2s', label: 'Tracker Load Time' },
    ],
    tech: ['Next.js', 'Chakra UI', 'Neon Postgres', 'Vercel'],
    href: 'https://me-platform-jf7p.vercel.app/tracker',
    image: '/projects/afsf-me-landing.png',
  },
  {
    id: 2,
    icon: FaCompass,
    category: 'Marketplace / Travel',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'IDTM Rwanda',
    subtitle: 'Local Tourism Marketplace',
    description:
      "A full-stack marketplace connecting Rwanda's local guides, artisans, food hosts, and homestay providers directly with travelers — removing the \"no marketing budget\" barrier that keeps genuine local experiences invisible next to big platforms with professional photography and ad spend. Multi-role accounts let a single login hold visitor, provider, and ambassador access with a dashboard switcher, and an ambassador program lets trusted local reps onboard and manage listings for non-tech-savvy providers.",
    stats: [
      { value: '94', label: 'Lighthouse Performance' },
      { value: '100', label: 'Accessibility Score' },
      { value: '3-in-1', label: 'Visitor / Provider / Ambassador' },
    ],
    tech: ['Next.js 15', 'TypeScript', 'Drizzle ORM', 'NextAuth v5'],
    href: 'https://www.idtmarkets.com',
    image: '/projects/idtm-hero.png',
  },
  {
    id: 3,
    icon: FaUsers,
    category: 'Community Platform',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'AFSF Community of Practice',
    subtitle: "Thematic Platforms for Africa's Food Systems",
    description:
      'A dedicated collaboration space for AFSF partners to connect, share resources, and advance food systems initiatives across the African continent. Features 9 thematic platforms covering the full spectrum of agricultural transformation.',
    stats: [
      { value: '9', label: 'Thematic Platforms' },
      { value: '5-step', label: 'Onboarding Flow' },
      { value: 'Pan-Africa', label: 'Coverage' },
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    href: 'https://thematic-platform-k1h1.vercel.app/',
    image: '/projects/thematic-platform.png',
  },
  {
    id: 4,
    icon: FaClipboardList,
    category: 'Event Platform',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'Africa Food Systems Forum 2026',
    subtitle: 'Event Registration System',
    description:
      'End-to-end event registration platform for the premier African agriculture and food systems gathering. Manages delegate registration, session tracking, and attendance for a 5-day summit in Kigali.',
    stats: [
      { value: '6,000+', label: 'Expected Attendees' },
      { value: '50+', label: 'Countries' },
      { value: '100+', label: 'Speakers' },
    ],
    tech: ['Next.js', 'TypeScript', 'Form Management', 'Email Automation'],
    href: 'https://afsf-event-registration-system.vercel.app/',
    image: '/projects/event-registration.png.png',
  },
  {
    id: 5,
    icon: FaLeaf,
    category: 'Certification Platform',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'AFSF Food Safety Certification',
    subtitle: 'Certification Made Simple',
    description:
      'Empowers farmers and food partners with internationally recognised certifications — covering GAP, Organic Farming, Farm Hygiene, Soil Health, HACCP, and Food Processing Standards across Africa\'s supply chain.',
    stats: [
      { value: '200+', label: 'Certified Members' },
      { value: '6', label: 'Programs' },
      { value: '98%', label: 'Satisfaction' },
    ],
    tech: ['React', 'PostgreSQL', 'Document Management', 'PDF Generation'],
    href: 'https://afsf-food-cerfitication-platform-vg.vercel.app/',
    image: '/projects/food-certification.png',
  },
  {
    id: 6,
    icon: FaBuilding,
    category: 'Property Development',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'HavenBridge Development',
    subtitle: 'Building Communities. Delivering Impact.',
    description:
      'A values-led property development platform bridging institutional capability with community insight to deliver dignified, culturally-aligned housing solutions — from modular homes and childcare centres to aged care and community housing.',
    stats: [
      { value: '150+', label: 'Projects Delivered' },
      { value: '25+', label: 'Gov. Partnerships' },
      { value: 'A+', label: 'Industry Rating' },
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CMS Integration'],
    href: 'https://haven-bridge-beta.vercel.app/',
    image: '/projects/haven-bridge.png',
  },
  {
    id: 7,
    icon: FaChartLine,
    category: 'FinTech / Investment',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'African Food Systems DealRoom',
    subtitle: 'Connecting MSMEs and Investors Through AI & Blockchain',
    description:
      'An interactive investment matchmaking dashboard connecting African food systems MSMEs with investors. Leverages AI and blockchain to facilitate transparent deal flow and accelerate investment into food systems value chains.',
    stats: [
      { value: 'AI', label: 'Powered Matching' },
      { value: 'Blockchain', label: 'Verified Deals' },
      { value: 'Pan-Africa', label: 'Coverage' },
    ],
    tech: ['React', 'AI/ML', 'Blockchain', 'Data Dashboard'],
    href: 'https://afsf-dealroom-platform.vercel.app/',
    image: '/projects/deal-room-hero.png',
  },
  {
    id: 8,
    icon: FaBolt,
    category: 'Task Marketplace',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'Zana',
    subtitle: "Africa's Short-Task Marketplace",
    description:
      "Connects African businesses with skilled professionals for short-duration work — design, social media, video, research, writing, and AI annotation — that would otherwise get assigned through WhatsApp groups with no contract or guaranteed payment. Escrowed payments lock funds when a task is posted and release to the worker's mobile money within minutes of approval, no bank account needed.",
    stats: [
      { value: '96+', label: 'Active Professionals' },
      { value: '4 min', label: 'Avg. Payout Time' },
      { value: '100%', label: 'Escrow Protected' },
    ],
    tech: ['Next.js', 'TypeScript', 'Mobile Money API', 'Escrow Payments'],
    href: 'https://useopportunityboard.com/',
    image: '/projects/zana-hero.png',
  },
  {
    id: 9,
    icon: FaCheckCircle,
    category: 'Corporate Platform',
    accent: '#047857',
    gradientFrom: '#022C22',
    gradientTo: '#047857',
    title: 'Swift Trading Services',
    subtitle: 'Telecommunications Excellence — Rwanda & Africa',
    description:
      'Corporate platform for a premier telecommunications infrastructure and network consultancy. Showcases solutions across street lighting, electrical systems, telecom equipment supply, and machinery services across Africa.',
    stats: [
      { value: '4', label: 'Service Verticals' },
      { value: 'Rwanda', label: 'HQ Market' },
      { value: 'B2B', label: 'Enterprise Focus' },
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-Commerce'],
    href: 'https://swift-trading-services.vercel.app/',
    image: '/projects/swift-trading.png',
  },
]

export default function Projects() {
  return (
    <Box>
      <PageHero
        eyebrow="Selected Work"
        title="Projects"
        lead="Live platforms deployed across Africa — from agricultural data infrastructure and investment marketplaces to event systems and community platforms."
        aside={
          <Box textAlign={{ base: "left", md: "right" }} flexShrink={0}>
            <Text fontFamily="heading" fontSize={{ base: "5xl", md: "72px" }} fontWeight="600" color="gray.900" letterSpacing="-0.03em" lineHeight="1">
              {allProjects.length}
            </Text>
            <Text mt={2} fontSize="sm" color="gray.500" fontWeight="500">Live Platforms</Text>
          </Box>
        }
      />

      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          {allProjects.map((project, idx) => {
            const imageFirst = idx % 2 === 1
            return (
              <Reveal key={project.id} borderTop="1px solid" borderColor="brand.border" py={{ base: 14, md: 20 }}>
                <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: 10, lg: 16 }} alignItems="center">
                  <GridItem order={{ base: 2, lg: imageFirst ? 2 : 1 }}>
                    <Flex align="center" gap={3}>
                      <Text fontSize="sm" fontWeight="700" color="gray.400" fontFamily="heading">
                        {String(idx + 1).padStart(2, "0")}
                      </Text>
                      <Box w="24px" h="1px" bg="gray.300" />
                      <Text fontSize="xs" fontWeight="700" color="brand.primary" letterSpacing="wider" textTransform="uppercase">
                        {project.category}
                      </Text>
                    </Flex>
                    <Heading as="h2" mt={5} fontSize={{ base: "3xl", md: "40px" }} fontWeight="800" color="gray.900" letterSpacing="-0.03em" lineHeight="1.1">
                      {project.title}
                    </Heading>
                    <Text mt={3} fontSize="md" fontWeight="500" color="gray.500">{project.subtitle}</Text>
                    <Text mt={6} fontSize="md" color="gray.600" lineHeight="1.85">{project.description}</Text>

                    <SimpleGrid columns={3} spacing={6} mt={8} pt={8} borderTop="1px solid" borderColor="brand.border">
                      {project.stats.map((st) => (
                        <Box key={st.label}>
                          <Text fontFamily="heading" fontSize={{ base: "2xl", md: "3xl" }} fontWeight="600" color="gray.900" letterSpacing="-0.02em" lineHeight="1">
                            {st.value}
                          </Text>
                          <Text mt={2} fontSize="xs" color="gray.500" fontWeight="500">{st.label}</Text>
                        </Box>
                      ))}
                    </SimpleGrid>

                    <Flex wrap="wrap" gap={2} mt={8}>
                      {project.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                    </Flex>

                    <ChakraLink
                      href={project.href} isExternal
                      display="inline-flex" alignItems="center" gap={2} mt={8}
                      px={6} h="46px" rounded="full" bg="brand.primary" color="white" fontSize="sm" fontWeight="600"
                      _hover={{ bg: "brand.primaryLight", textDecoration: "none", gap: 3 }} transition="all 0.2s"
                    >
                      View Live Project <FaArrowRight size={11} />
                    </ChakraLink>
                  </GridItem>

                  <GridItem order={{ base: 1, lg: imageFirst ? 1 : 2 }}>
                    <ChakraLink href={project.href} isExternal display="block" _hover={{ textDecoration: "none" }}>
                      <Box
                        position="relative" rounded="2xl" overflow="hidden" bg="gray.100"
                        border="1px solid" borderColor="brand.border"
                        boxShadow="0 24px 60px rgba(17,24,39,0.10)"
                        sx={{ aspectRatio: "16 / 10" }}
                        transition="transform 0.4s ease"
                        _hover={{ transform: "translateY(-6px)" }}
                      >
                        <Image
                          src={project.image} alt={project.title} fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          style={{ objectFit: "cover", objectPosition: "top" }}
                        />
                      </Box>
                    </ChakraLink>
                  </GridItem>
                </Grid>
              </Reveal>
            )
          })}
        </Container>
      </Box>

      <CtaBanner title="Have a project" highlight="in mind?" bg="#EAF3EE" secondary={null} />
    </Box>
  )
}
