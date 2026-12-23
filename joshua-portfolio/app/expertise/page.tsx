"use client";

import { Box, Container, Heading, Text, SimpleGrid, Flex, Icon, VStack } from "@chakra-ui/react";
import {
  FaDatabase,
  FaChartBar,
  FaUsers,
  FaSeedling,
  FaCode,
  FaProjectDiagram,
  FaCheck,
} from "react-icons/fa";
import { CtaBanner, IconTile, PageHero, Reveal, SECTION_PY, SectionHeader, cardStyle } from "@/components/ui";

const services = [
  {
    icon: FaSeedling,
    title: "Agricultural Technology",
    description:
      "End-to-end technology solutions designed for food systems and agricultural development programs across Sub-Saharan Africa.",
    deliverables: [
      "Agricultural data management platforms",
      "Farm-level program tracking systems",
      "Digital tools for extension workers and field agents",
      "Program beneficiary databases and dashboards",
    ],
  },
  {
    icon: FaDatabase,
    title: "Data Systems & Pipelines",
    description:
      "Scalable data infrastructure for collecting, processing, and reporting development program data at national and continental scale.",
    deliverables: [
      "End-to-end pipelines (KoboToolbox, ODK, DHIS2)",
      "Automated reporting and ETL workflows",
      "Multi-country data aggregation systems",
      "Real-time dashboards for program managers",
    ],
  },
  {
    icon: FaChartBar,
    title: "M&E Framework Design",
    description:
      "Results frameworks and monitoring systems aligned with international donor reporting standards.",
    deliverables: [
      "Theory of Change development",
      "Results frameworks and logframes",
      "Indicator tracking and performance measurement",
      "Mid-term and final evaluation support",
    ],
  },
  {
    icon: FaUsers,
    title: "Stakeholder Engagement",
    description:
      "Digital platforms and processes that facilitate coordination across governments, NGOs, and development partners.",
    deliverables: [
      "Stakeholder management platforms",
      "Multi-sector coordination tools",
      "Communication and engagement strategies",
      "Partner capacity-building workshops",
    ],
  },
  {
    icon: FaProjectDiagram,
    title: "Impact Assessment",
    description:
      "Rigorous analytical approaches that quantify development impact and support strategic decisions for donor reporting.",
    deliverables: [
      "Baseline, midline, and endline studies",
      "Statistical modelling and regression analysis",
      "Impact visualisations for donor reports",
      "Evidence synthesis and policy briefs",
    ],
  },
  {
    icon: FaCode,
    title: "Tech Product Development",
    description:
      "Full-stack digital products built for African development organisations and public sector partners.",
    deliverables: [
      "Web applications and analytics dashboards",
      "API integrations with government systems",
      "Mobile-first tools for low-bandwidth environments",
      "Open-source development and documentation",
    ],
  },
];

const frameworks = [
  "OECD DAC Criteria",
  "SDG 2 — Zero Hunger",
  "Theory of Change",
  "DCED Standards",
  "MEAL Frameworks",
  "Logical Framework Analysis",
  "Results-Based Management",
  "Beneficiary Tracking",
  "Data Quality Assurance",
  "Impact Measurement",
];

const clients = [
  {
    name: "AGRA",
    full: "Alliance for a Green Revolution in Africa",
    description:
      "Current employer. Leading tech product development, M&E systems, and data infrastructure for pan-African agricultural programs under the AFS Forum (AFSF).",
  },
  {
    name: "NGOs & INGOs",
    full: "International Non-Governmental Organisations",
    description:
      "Data systems and M&E frameworks for humanitarian and development organisations operating across multiple African countries.",
  },
  {
    name: "Government Agencies",
    full: "National & County Government Partners",
    description:
      "Technology solutions and digital tools that support government-led agricultural programs and public sector data reporting.",
  },
  {
    name: "Development Partners",
    full: "Bilateral & Multilateral Donors",
    description:
      "Impact assessment systems and performance analytics that meet international donor reporting and accountability standards.",
  },
];

export default function Expertise() {
  return (
    <Box>
      <PageHero
        eyebrow="Capabilities"
        title="Expertise &"
        highlight="Services"
        lead="Technology, data, and M&E capabilities tailored for development organisations working across African food systems."
      />

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.05} {...cardStyle}>
                <IconTile icon={s.icon} />
                <Heading as="h3" mt={6} fontSize="xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                  {s.title}
                </Heading>
                <Text mt={3} fontSize="sm" color="gray.600" lineHeight="1.75">{s.description}</Text>
                <VStack align="stretch" spacing={3} mt={6} pt={6} borderTop="1px solid" borderColor="brand.border">
                  {s.deliverables.map((d) => (
                    <Flex key={d} gap={3} align="flex-start">
                      <Icon as={FaCheck} boxSize={3} color="brand.primary" mt={1} flexShrink={0} />
                      <Text fontSize="sm" color="gray.700" lineHeight="1.6">{d}</Text>
                    </Flex>
                  ))}
                </VStack>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ── CLIENTS ──────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#EAF3EE">
        <Container maxW="container.xl">
          <SectionHeader eyebrow="Clients & Partners" title="Who I Work With" />
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {clients.map((c, i) => (
              <Reveal key={c.name} delay={(i % 2) * 0.05} {...cardStyle} p={{ base: 7, md: 9 }}>
                <Heading as="h3" fontSize="2xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                  {c.name}
                </Heading>
                <Text mt={1} fontSize="sm" color="brand.primary" fontWeight="600">{c.full}</Text>
                <Text mt={4} fontSize="md" color="gray.600" lineHeight="1.75">{c.description}</Text>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ── FRAMEWORKS ───────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <SectionHeader
            align="center"
            eyebrow="Standards"
            title="Frameworks & Standards"
            lead="Work aligned with internationally recognised development and M&E standards."
          />
          <Flex wrap="wrap" justify="center" gap={3} maxW="900px" mx="auto">
            {frameworks.map((f) => (
              <Text
                key={f} px={5} py={2.5} rounded="full" bg="white" border="1px solid" borderColor="brand.border"
                fontSize="sm" fontWeight="500" color="gray.800"
              >
                {f}
              </Text>
            ))}
          </Flex>
        </Container>
      </Box>

      <CtaBanner title="Need these capabilities for" highlight="your program?" bg="#EAF3EE" />
    </Box>
  );
}
