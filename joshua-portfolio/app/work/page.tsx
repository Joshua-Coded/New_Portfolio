"use client";

import { Box, Container, Heading, Text, SimpleGrid, Flex, Grid, GridItem, Icon } from "@chakra-ui/react";
import { FaCheck } from "react-icons/fa";
import { CtaBanner, PageHero, Reveal, SECTION_PY, SectionHeader, Tag, cardStyle } from "@/components/ui";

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
];

export default function Work() {
  return (
    <Box>
      <PageHero
        eyebrow="Current Role"
        title="Professional"
        highlight="Work"
        lead="IT Consultant at AGRA building technology products and data systems for agricultural transformation under the AFS Forum (AFSF)."
      />

      {/* ── CURRENT ROLE ─────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <Box {...cardStyle} p={{ base: 7, md: 12 }} _hover={undefined}>
            <Flex
              direction={{ base: "column", md: "row" }} justify="space-between" align={{ base: "flex-start", md: "flex-end" }}
              gap={4} pb={8} borderBottom="1px solid" borderColor="brand.border"
            >
              <Box>
                <Text fontSize="xs" fontWeight="700" color="brand.primary" letterSpacing="widest" textTransform="uppercase">
                  AGRA — Alliance for a Green Revolution in Africa
                </Text>
                <Heading as="h2" mt={3} fontSize={{ base: "3xl", md: "4xl" }} fontWeight="800" color="gray.900" letterSpacing="-0.03em">
                  IT Consultant
                </Heading>
              </Box>
              <Text fontSize="md" color="gray.500" fontWeight="500">2024 – Present · Kigali, Rwanda</Text>
            </Flex>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacingX={10} spacingY={6} pt={8}>
              {responsibilities.map((item) => (
                <Flex key={item} gap={3} align="flex-start">
                  <Flex mt={1} w={5} h={5} rounded="full" bg="#ECFDF5" align="center" justify="center" flexShrink={0}>
                    <Icon as={FaCheck} boxSize={2.5} color="brand.primary" />
                  </Flex>
                  <Text fontSize="md" color="gray.700" lineHeight="1.7">{item}</Text>
                </Flex>
              ))}
            </SimpleGrid>
          </Box>
        </Container>
      </Box>

      {/* ── CASE STUDIES ─────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#EAF3EE">
        <Container maxW="container.xl">
          <SectionHeader
            eyebrow="Key Initiatives"
            title="Case Studies"
            lead="The problems I was brought in to solve, and how I solved them."
          />
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.title} delay={(i % 3) * 0.05} {...cardStyle} display="flex" flexDirection="column">
                <Text fontSize="xs" fontWeight="700" color="brand.primary" letterSpacing="wider" textTransform="uppercase">
                  {cs.category}
                </Text>
                <Heading as="h3" mt={3} fontSize="xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                  {cs.title}
                </Heading>
                <Box mt={6}>
                  <Text fontSize="xs" fontWeight="700" color="gray.400" letterSpacing="wider" textTransform="uppercase">Challenge</Text>
                  <Text mt={2} fontSize="sm" color="gray.600" lineHeight="1.75">{cs.challenge}</Text>
                </Box>
                <Box mt={5}>
                  <Text fontSize="xs" fontWeight="700" color="gray.400" letterSpacing="wider" textTransform="uppercase">Approach</Text>
                  <Text mt={2} fontSize="sm" color="gray.600" lineHeight="1.75">{cs.approach}</Text>
                </Box>
                <Flex wrap="wrap" gap={2} mt="auto" pt={7}>
                  {cs.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                </Flex>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <CtaBanner title="Interested in working" highlight="together?" bg="#F5F7F6" />
    </Box>
  );
}
