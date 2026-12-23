"use client";

import { Box, Container, Heading, Text, SimpleGrid, Flex, Grid, GridItem } from "@chakra-ui/react";
import { CtaBig, PageHero, Reveal, SECTION_PY, SectionHeader, Tag } from "@/components/ui";

const caseStudies = [
  {
    title: "AFS Forum Data Systems",
    category: "Data Systems",
    challenge:
      "No unified data infrastructure to track multi-country program implementation across African states.",
    approach:
      "Built a centralised PostgreSQL pipeline with automated ETL and real-time dashboards for program managers.",
    tech: ["Python", "PostgreSQL", "React", "AWS"],
  },
  {
    title: "Agricultural Tech Platform",
    category: "Product Development",
    challenge:
      "Partner organizations lacked scalable digital tools to register and monitor farmer program participation.",
    approach:
      "Delivered a full-stack Next.js application with ODK integration, beneficiary tracking, and offline support.",
    tech: ["Next.js", "Node.js", "MongoDB", "Docker"],
  },
  {
    title: "M&E Framework Design",
    category: "M&E",
    challenge:
      "AGRA's partner programs lacked standardised measurement approaches aligned to donor reporting standards.",
    approach:
      "Co-designed Theory of Change, indicator sets, and logframes accepted by multiple partner organisations.",
    tech: ["Excel", "Power BI", "Python", "Statistical Analysis"],
  },
  {
    title: "Stakeholder Engagement Hub",
    category: "Engagement",
    challenge:
      "Fragmented communication across government, NGO, and private sector partners slowed program coordination.",
    approach:
      "Deployed a CRM-backed engagement platform with automated outreach workflows and structured reporting.",
    tech: ["CRM Systems", "Data Analytics", "Communication Tools"],
  },
  {
    title: "Performance Tracking Tools",
    category: "Analytics",
    challenge:
      "Manual reporting processes consumed significant hours per cycle and introduced data quality errors.",
    approach:
      "Built automated Python pipelines and Tableau dashboards, cutting reporting time and improving accuracy.",
    tech: ["Python", "Tableau", "API Integration", "Automation"],
  },
  {
    title: "Impact Assessment System",
    category: "Assessment",
    challenge:
      "Donors required rigorous evidence of agricultural intervention outcomes across dispersed program geographies.",
    approach:
      "Designed statistical modelling frameworks and visualisations used in donor investment decisions.",
    tech: ["R", "Statistical Modeling", "Data Visualization"],
  },
];

const responsibilities = [
  "Develop and maintain technology products for agricultural development programs",
  "Build data collection and management systems for monitoring & evaluation",
  "Lead stakeholder engagement initiatives across government and NGO partners",
  "Design M&E frameworks and impact assessment tools aligned to donor standards",
  "Create dashboards and reporting tools for executive decision-makers",
  "Manage multi-country data collection and quality assurance processes",
  "Analyse institutional social media and lead research & development on new digital initiatives",
];

const label = { fontSize: "xs", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" as const };

export default function Work() {
  return (
    <Box>
      <PageHero
        index="04"
        eyebrow="Experience"
        title="Professional"
        highlight="work."
        lead="IT Consultant at AGRA building technology products and data systems for agricultural transformation under the AFS Forum (AFSF)."
        facts={[
          { k: "Current", v: "AGRA · AFS Forum" },
          { k: "Case studies", v: "6 key initiatives" },
          { k: "Based in", v: "Kigali, Rwanda" },
        ]}
        visual={
          <Box position="relative">
            <Box rounded="3xl" overflow="hidden" h={{ base: "300px", md: "380px" }} bgImage="url('/joshua-pavilion.jpg')"
              bgSize="cover" bgPosition="center 30%" />
            <Box position={{ base: "relative", md: "absolute" }} mt={{ base: -16, md: 0 }} mx={{ base: 4, md: 0 }}
              left={{ md: "-48px" }} bottom={{ md: "-40px" }} w={{ md: "330px" }}
              bg="brand.ink" color="brand.paper" rounded="2xl" p={6} boxShadow="0 30px 70px -25px rgba(11,20,17,0.6)">
              <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.accent">Track record</Text>
              {[
                { y: "2024 – Now", t: "IT Consultant, AGRA" },
                { y: "2024", t: "Software Eng. graduate, ALU" },
                { y: "2022 – 24", t: "R&D projects" },
              ].map((r, i) => (
                <Flex key={r.t} mt={4} gap={3} align="center">
                  <Box w={2.5} h={2.5} rounded="full" bg={i === 0 ? "brand.accent" : "whiteAlpha.400"} flexShrink={0} />
                  <Text fontFamily="heading" fontStyle="italic" fontSize="sm" color="whiteAlpha.600" w="84px" flexShrink={0}>{r.y}</Text>
                  <Text fontSize="sm" fontWeight="500">{r.t}</Text>
                </Flex>
              ))}
            </Box>
          </Box>
        }
        words={caseStudies.map((c) => c.category)}
      />

      {/* ── CURRENT ROLE ─────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="white">
        <Container maxW="container.xl">
          <Box bg="brand.ink" color="brand.paper" rounded="3xl" p={{ base: 8, md: 14 }} position="relative" overflow="hidden">
            <Box position="absolute" right="-100px" top="-100px" w="360px" h="360px" rounded="full" border="1px solid" borderColor="whiteAlpha.200" />
            <Grid templateColumns={{ base: "1fr", lg: "5fr 7fr" }} gap={{ base: 10, lg: 16 }} position="relative">
              <GridItem>
                <Flex align="center" gap={2} display="inline-flex" px={3} py={1} rounded="full" bg="brand.accent" color="brand.ink">
                  <Box w={2} h={2} rounded="full" bg="brand.ink" />
                  <Text {...label}>Now</Text>
                </Flex>
                <Text mt={8} {...label} color="whiteAlpha.600">AGRA — Alliance for a Green Revolution in Africa</Text>
                <Heading as="h2" mt={3} fontSize={{ base: "48px", md: "72px" }} fontWeight="700" letterSpacing="-0.05em" lineHeight="0.95">
                  IT <Box as="span" fontStyle="italic" fontWeight="500" color="brand.accent">Consultant</Box>
                </Heading>
                <Text mt={6} fontSize="lg" color="whiteAlpha.700">2024 – Present · Kigali, Rwanda</Text>
              </GridItem>
              <GridItem>
                <Box borderTop="1px solid" borderColor="whiteAlpha.300">
                  {responsibilities.map((r, i) => (
                    <Flex key={r} gap={5} py={4} borderBottom="1px solid" borderColor="whiteAlpha.200" align="baseline">
                      <Text fontFamily="heading" fontStyle="italic" color="brand.accent" w="28px" flexShrink={0}>0{i + 1}</Text>
                      <Text fontSize="md" color="whiteAlpha.900" lineHeight="1.6">{r}</Text>
                    </Flex>
                  ))}
                </Box>
              </GridItem>
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* ── CASE STUDIES (editorial rows) ────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader
            index="02"
            eyebrow="Key initiatives"
            title={<>Case <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">studies.</Box></>}
            lead="The problems I was brought in to solve, and how I solved them."
          />
          <Box borderTop="1px solid" borderColor="brand.ink">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.title}>
                <Grid
                  templateColumns={{ base: "1fr", lg: "1.1fr 1fr 1fr" }}
                  gap={{ base: 6, lg: 12 }}
                  py={{ base: 10, md: 12 }}
                  borderBottom="1px solid"
                  borderColor="brand.border"
                >
                  <Box>
                    <Flex align="center" gap={3}>
                      <Text fontFamily="heading" fontStyle="italic" fontSize="xl" color="brand.primary">0{i + 1}</Text>
                      <Text {...label} color="gray.500">{cs.category}</Text>
                    </Flex>
                    <Heading as="h3" mt={4} fontSize={{ base: "2xl", md: "36px" }} fontWeight="600" letterSpacing="-0.03em" color="brand.ink" lineHeight="1.1">
                      {cs.title}
                    </Heading>
                    <Flex wrap="wrap" gap={2} mt={6}>
                      {cs.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                    </Flex>
                  </Box>
                  <Box>
                    <Text {...label} color="brand.primary">The challenge</Text>
                    <Text mt={3} fontSize="md" color="gray.700" lineHeight="1.8">{cs.challenge}</Text>
                  </Box>
                  <Box>
                    <Text {...label} color="brand.primary">The approach</Text>
                    <Text mt={3} fontSize="md" color="gray.700" lineHeight="1.8">{cs.approach}</Text>
                  </Box>
                </Grid>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      <CtaBig title="Interested in working" highlight="together?" />
    </Box>
  );
}
