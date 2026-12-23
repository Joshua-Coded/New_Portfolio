"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Flex,
  Grid,
  GridItem,
  Icon,
} from "@chakra-ui/react";
import {
  FaCode,
  FaChartBar,
  FaClipboardList,
  FaServer,
  FaMapMarkerAlt,
  FaBuilding,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import {
  CtaBanner,
  IconTile,
  PageHero,
  Reveal,
  SECTION_PY,
  SectionHeader,
  StatsStrip,
  Tag,
  cardStyle,
} from "@/components/ui";

const timeline = [
  {
    period: "2024 – Present",
    title: "IT Consultant",
    organisation: "AGRA — Alliance for a Green Revolution in Africa",
    location: "Kigali, Rwanda",
    description:
      "Leading the development of technology products, data management systems, and monitoring & evaluation frameworks that track program performance across multiple African countries under the AFS Forum (AFSF).",
  },
  {
    period: "2024",
    title: "Software Engineering Graduate",
    organisation: "African Leadership University",
    location: "Kigali, Rwanda",
    description:
      "Specialized in low-level systems engineering, artificial intelligence & machine learning, full-stack web development, and blockchain technologies. Built a strong academic foundation in technology applied to African development contexts.",
  },
  {
    period: "2022 – 2024",
    title: "Research & Development Projects",
    organisation: "Independent & Academic",
    location: "Remote / Africa",
    description:
      "Designed data collection tools, automated reporting pipelines, and analytical dashboards applied to public health, agriculture, and education sectors. Collaborated with faculty and external organisations on applied technology research.",
  },
];

const skills = [
  { category: "Programming", items: ["Python", "JavaScript", "TypeScript", "R", "SQL", "C"], icon: FaCode },
  { category: "Data & Analytics", items: ["Power BI", "Tableau", "PostgreSQL", "TensorFlow", "Statistical Modeling"], icon: FaChartBar },
  { category: "M&E Tools", items: ["KoboToolbox", "ODK", "DHIS2", "Excel (Advanced)", "Impact Assessment"], icon: FaClipboardList },
  { category: "Infrastructure", items: ["Next.js", "Node.js", "Docker", "AWS", "Git", "CI/CD"], icon: FaServer },
];

const impactStats = [
  { to: 9, suffix: "", label: "Deployed Platforms" },
  { to: 118, suffix: "+", label: "Countries Reached" },
  { to: 6000, suffix: "+", label: "Expected Attendees" },
  { to: 200, suffix: "+", label: "Certified Members" },
];

const profileDetails = [
  { icon: FaMapMarkerAlt, label: "Location", value: "Kigali, Rwanda" },
  { icon: FaBuilding, label: "Organisation", value: "AGRA" },
  { icon: FaEnvelope, label: "Email", value: "opportunityjobs290@gmail.com" },
  { icon: FaLinkedin, label: "LinkedIn", value: "in/joshua-a-5760b3196" },
];

const socials = [
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/joshua-a-5760b3196/" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/Joshua-Coded" },
  { icon: FaEnvelope, label: "Email", href: "mailto:opportunityjobs290@gmail.com" },
];

export default function About() {
  return (
    <Box>
      <PageHero
        eyebrow="Background"
        title="About"
        highlight="Me"
        lead="A technology professional at the intersection of software engineering, data science, and agricultural development."
      />

      {/* ── BIO + PROFILE ────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <Grid templateColumns={{ base: "1fr", lg: "1fr 380px" }} gap={{ base: 12, lg: 20 }} alignItems="start">
            <GridItem>
              <VStack align="stretch" spacing={6}>
                <Text fontSize={{ base: "lg", md: "xl" }} color="gray.800" lineHeight="1.75">
                  Joshua Alana is an IT Consultant and Software Engineer currently at the{" "}
                  <Text as="span" color="brand.primary" fontWeight="600">
                    Alliance for a Green Revolution in Africa (AGRA)
                  </Text>
                  , where he leads the development of technology products, data management
                  systems, and monitoring &amp; evaluation frameworks under the AFS Forum (AFSF)
                  across Sub-Saharan Africa.
                </Text>
                <Text fontSize="md" color="gray.600" lineHeight="1.9">
                  A graduate of{" "}
                  <Text as="span" color="gray.900" fontWeight="600">African Leadership University</Text>{" "}
                  with a degree in Software Engineering, Joshua brings deep technical expertise in
                  full-stack development, machine learning, and systems architecture. He has applied
                  this foundation to build scalable data pipelines, automated reporting tools, and
                  stakeholder management platforms that serve some of Africa&apos;s most complex
                  development programs.
                </Text>
                <Text fontSize="md" color="gray.600" lineHeight="1.9">
                  His approach combines rigorous technical execution with a nuanced understanding of
                  the African development context — designing solutions that are practical in
                  low-connectivity environments, aligned with international M&amp;E standards, and
                  built for long-term organizational adoption. He is passionate about evidence-based
                  decision making and the role that well-designed information systems play in driving
                  agricultural transformation.
                </Text>

                <Box mt={4} pl={7} borderLeft="3px solid" borderColor="brand.primary">
                  <Text fontFamily="heading" fontSize={{ base: "xl", md: "2xl" }} fontStyle="italic" color="gray.900" lineHeight="1.5">
                    &ldquo;Technology that does not serve people and communities is just expensive
                    noise. Every system I build must trace a clear line back to development
                    impact.&rdquo;
                  </Text>
                  <Text mt={4} fontSize="sm" fontWeight="600" color="brand.primary">
                    — Joshua Alana
                  </Text>
                </Box>
              </VStack>
            </GridItem>

            <GridItem position={{ lg: "sticky" }} top={{ lg: "100px" }}>
              <Box {...cardStyle} p={0} overflow="hidden" _hover={undefined}>
                <Box h="300px" bgImage="url('/Joshua_Alana.jpg')" bgSize="cover" bgPosition="center 20%" />
                <Box p={7}>
                  <Text fontWeight="700" fontSize="xl" color="gray.900" letterSpacing="-0.02em">Joshua Alana</Text>
                  <Text fontSize="sm" color="gray.500" mt={1}>IT Consultant &amp; Software Engineer</Text>
                  <Flex align="center" gap={2} mt={4}>
                    <Box w={2} h={2} rounded="full" bg="brand.status" />
                    <Text fontSize="xs" color="brand.primary" fontWeight="600">Available for Engagements</Text>
                  </Flex>

                  <VStack align="stretch" spacing={4} mt={6} pt={6} borderTop="1px solid" borderColor="brand.border">
                    {profileDetails.map((item) => (
                      <Flex key={item.label} align="center" gap={3}>
                        <Icon as={item.icon} boxSize={3.5} color="gray.400" flexShrink={0} />
                        <Box minW={0}>
                          <Text fontSize="xs" color="gray.500" fontWeight="600" textTransform="uppercase" letterSpacing="wide">{item.label}</Text>
                          <Text fontSize="sm" color="gray.800" noOfLines={1}>{item.value}</Text>
                        </Box>
                      </Flex>
                    ))}
                  </VStack>

                  <Flex gap={2} mt={6} pt={6} borderTop="1px solid" borderColor="brand.border">
                    {socials.map((s) => (
                      <Flex
                        key={s.label} as="a" href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer" aria-label={s.label}
                        w={10} h={10} rounded="full" align="center" justify="center"
                        bg="gray.100" color="gray.700"
                        _hover={{ bg: "brand.primary", color: "white" }} transition="all 0.2s"
                      >
                        <Icon as={s.icon} boxSize={4} />
                      </Flex>
                    ))}
                  </Flex>
                </Box>
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      <StatsStrip stats={impactStats} />

      {/* ── JOURNEY ──────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#EAF3EE">
        <Container maxW="container.xl">
          <SectionHeader eyebrow="Experience" title="Professional Journey" />
          <Box borderTop="1px solid" borderColor="brand.border">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <Grid
                  templateColumns={{ base: "1fr", md: "220px 1fr" }}
                  gap={{ base: 3, md: 12 }}
                  py={{ base: 8, md: 10 }}
                  borderBottom="1px solid" borderColor="brand.border"
                >
                  <Box>
                    <Text fontSize="sm" fontWeight="700" color="brand.primary">{item.period}</Text>
                    <Text fontSize="sm" color="gray.500" mt={1}>{item.location}</Text>
                  </Box>
                  <Box>
                    <Heading as="h3" fontSize="2xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                      {item.title}
                    </Heading>
                    <Text fontSize="md" fontWeight="500" color="gray.700" mt={1}>{item.organisation}</Text>
                    <Text fontSize="md" color="gray.600" lineHeight="1.8" mt={4} maxW="760px">
                      {item.description}
                    </Text>
                  </Box>
                </Grid>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── SKILLS ───────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <SectionHeader eyebrow="Technical Stack" title="Skills & Tools" />
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {skills.map((s, i) => (
              <Reveal key={s.category} delay={i * 0.05} {...cardStyle}>
                <Flex align="center" gap={4}>
                  <IconTile icon={s.icon} />
                  <Heading as="h3" fontSize="xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                    {s.category}
                  </Heading>
                </Flex>
                <Flex wrap="wrap" gap={2} mt={6}>
                  {s.items.map((item) => <Tag key={item}>{item}</Tag>)}
                </Flex>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <CtaBanner title="Let's build something" highlight="meaningful" bg="#EAF3EE" />
    </Box>
  );
}
