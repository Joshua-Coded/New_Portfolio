"use client";

import { Box, Container, Heading, Text, VStack, SimpleGrid, Flex, Grid, GridItem, Icon } from "@chakra-ui/react";
import {
  FaCode,
  FaChartBar,
  FaClipboardList,
  FaServer,
  FaFlask,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { ScrollText } from "@/components/motion";
import { Collage, CtaBig, IconTile, PageHero, Reveal, RotatingBadge, SECTION_PY, SectionHeader } from "@/components/ui";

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
  { category: "Research & Development", items: ["Social Media Analytics", "Social Listening", "Audience Insights", "Desk Research", "Prototyping"], icon: FaFlask },
];

const details = [
  { label: "Location", value: "Kigali, Rwanda" },
  { label: "Organisation", value: "AGRA" },
  { label: "Email", value: "opportunityjobs290@gmail.com" },
  { label: "LinkedIn", value: "in/joshua-a-5760b3196" },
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
        index="01"
        eyebrow="About"
        title="About"
        highlight="me."
        lead="A technology professional at the intersection of software engineering, data science, and agricultural development."
        facts={[
          { k: "Based in", v: "Kigali, Rwanda" },
          { k: "Role", v: "IT Consultant, AGRA" },
          { k: "Education", v: "African Leadership University" },
        ]}
        visual={
          <Collage
            images={[
              { src: "/Joshua_Alana.jpg", alt: "Joshua Alana", pos: "center 20%" },
              { src: "/joshua-pavilion.jpg", alt: "Joshua at the UAE–Africa Pavilion", pos: "center 30%" },
              { src: "/projects/afsf-me-landing.png", alt: "AFSF M&E platform" },
            ]}
            badge={<RotatingBadge text="Software Engineer • IT Consultant • " size={120} />}
          />
        }
        words={["Software Engineer", "IT Consultant", "M&E Specialist", "Data Systems", "Kigali, Rwanda"]}
      />

      {/* ── INTRO ────────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="white">
        <Container maxW="container.xl">
          <Grid templateColumns={{ base: "1fr", lg: "5fr 7fr" }} gap={{ base: 14, lg: 20 }} alignItems="start">
            <GridItem position={{ lg: "sticky" }} top={{ lg: "100px" }}>
              <Box position="relative">
                <Box rounded="3xl" overflow="hidden" h={{ base: "460px", md: "620px" }}
                  bgImage="url('/Joshua_Alana.jpg')" bgSize="cover" bgPosition="center 20%" />
                <Box position="absolute" bottom="-40px" right={{ base: "12px", md: "-40px" }}>
                  <RotatingBadge text="Joshua Alana • IT Consultant • " size={120} />
                </Box>
              </Box>
              <Flex gap={2} mt={14}>
                {socials.map((s) => (
                  <Flex key={s.label} as="a" href={s.href} aria-label={s.label}
                    target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    w="44px" h="44px" rounded="full" border="1px solid" borderColor="brand.ink" align="center" justify="center"
                    color="brand.ink" _hover={{ bg: "brand.ink", color: "brand.accent" }} transition="all 0.2s">
                    <Icon as={s.icon} boxSize={4} />
                  </Flex>
                ))}
              </Flex>
            </GridItem>

            <GridItem>
              <ScrollText fontFamily="heading" fontSize={{ base: "2xl", md: "40px" }} lineHeight="1.25" letterSpacing="-0.02em" color="brand.ink"
                text="Joshua Alana is an IT Consultant and Software Engineer currently at the Alliance for a Green Revolution in Africa (AGRA), where he leads the development of technology products, data management systems, and monitoring & evaluation frameworks under the AFS Forum (AFSF) across Sub-Saharan Africa." />

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 6, md: 10 }} mt={{ base: 10, md: 14 }}>
                <Text fontSize="md" color="gray.700" lineHeight="1.9">
                  A graduate of <b>African Leadership University</b> with a degree in Software Engineering, Joshua brings
                  deep technical expertise in full-stack development, machine learning, and systems architecture. He has
                  applied this foundation to build scalable data pipelines, automated reporting tools, and stakeholder
                  management platforms that serve some of Africa&apos;s most complex development programs.
                </Text>
                <Text fontSize="md" color="gray.700" lineHeight="1.9">
                  His approach combines rigorous technical execution with a nuanced understanding of the African
                  development context — designing solutions that are practical in low-connectivity environments, aligned
                  with international M&amp;E standards, and built for long-term organizational adoption. He is passionate
                  about evidence-based decision making and the role that well-designed information systems play in
                  driving agricultural transformation.
                </Text>
              </SimpleGrid>

              <Box mt={{ base: 12, md: 16 }} bg="brand.accent" rounded="3xl" p={{ base: 8, md: 10 }} position="relative">
                <Text position="absolute" top={2} left={6} fontFamily="heading" fontSize="120px" lineHeight="1" color="brand.ink" opacity={0.15}>
                  &ldquo;
                </Text>
                <Text position="relative" fontFamily="heading" fontStyle="italic" fontSize={{ base: "xl", md: "2xl" }} lineHeight="1.45" color="brand.ink">
                  Technology that does not serve people and communities is just expensive noise. Every system I build must
                  trace a clear line back to development impact.
                </Text>
                <Text mt={5} fontSize="sm" fontWeight="700" color="brand.ink">— Joshua Alana</Text>
              </Box>

              <SimpleGrid columns={{ base: 1, sm: 2 }} mt={{ base: 12, md: 14 }} borderTop="1px solid" borderColor="brand.ink">
                {details.map((d) => (
                  <Box key={d.label} py={5} borderBottom="1px solid" borderColor="brand.border" pr={4}>
                    <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">{d.label}</Text>
                    <Text mt={1} fontSize="md" color="brand.ink" noOfLines={1}>{d.value}</Text>
                  </Box>
                ))}
              </SimpleGrid>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* ── JOURNEY (dark) ───────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.forest" color="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader index="02" eyebrow="Experience" title="Professional journey." dark />
          <Box borderTop="1px solid" borderColor="whiteAlpha.300">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <Grid templateColumns={{ base: "1fr", md: "280px 1fr" }} gap={{ base: 4, md: 12 }}
                  py={{ base: 10, md: 14 }} borderBottom="1px solid" borderColor="whiteAlpha.300">
                  <Box>
                    <Text fontFamily="heading" fontStyle="italic" fontSize={{ base: "3xl", md: "44px" }} lineHeight="1" color="brand.accent">
                      {item.period}
                    </Text>
                    <Text mt={3} fontSize="sm" color="whiteAlpha.600">{item.location}</Text>
                  </Box>
                  <Box>
                    <Heading as="h3" fontSize={{ base: "2xl", md: "36px" }} fontWeight="600" letterSpacing="-0.03em">
                      {item.title}
                    </Heading>
                    <Text mt={2} fontSize="md" color="whiteAlpha.800" fontWeight="500">{item.organisation}</Text>
                    <Text mt={5} fontSize="md" color="whiteAlpha.700" lineHeight="1.85" maxW="720px">{item.description}</Text>
                  </Box>
                </Grid>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── SKILLS ───────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader index="03" eyebrow="Technical stack" title={<>Skills &amp; <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">tools.</Box></>} />
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 5 }} spacing={{ base: 10, lg: 8 }}>
            {skills.map((s, i) => (
              <Reveal key={s.category} delay={i * 0.05}>
                <IconTile icon={s.icon} />
                <Heading as="h3" mt={6} fontSize="2xl" fontWeight="600" letterSpacing="-0.02em" color="brand.ink">{s.category}</Heading>
                <VStack align="stretch" spacing={0} mt={5} borderTop="1px solid" borderColor="brand.ink">
                  {s.items.map((item) => (
                    <Text key={item} py={3} borderBottom="1px solid" borderColor="brand.border" fontSize="md" color="gray.700">
                      {item}
                    </Text>
                  ))}
                </VStack>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <CtaBig />
    </Box>
  );
}
