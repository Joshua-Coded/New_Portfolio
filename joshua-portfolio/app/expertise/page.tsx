"use client";

import { Box, Container, Heading, Text, SimpleGrid, Flex, Grid, Icon } from "@chakra-ui/react";
import {
  FaDatabase,
  FaChartBar,
  FaUsers,
  FaSeedling,
  FaCode,
  FaProjectDiagram,
  FaFlask,
  FaCheck,
} from "react-icons/fa";
import { CtaBig, IconTile, PageHero, Reveal, SECTION_PY, SectionHeader } from "@/components/ui";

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
  {
    icon: FaFlask,
    title: "Research & Development",
    description:
      "Social media analysis and applied research that help institutions understand their audiences and decide what to build next.",
    deliverables: [
      "Social media analytics and listening for institutions",
      "Audience, sentiment and engagement insight reports",
      "Desk research, benchmarking and feasibility studies",
      "Prototyping and piloting new digital solutions",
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
        index="02"
        eyebrow="Services"
        title="Expertise &"
        highlight="services."
        lead="Technology, data, and M&E capabilities tailored for development organisations working across African food systems."
        facts={[
          { k: "Services", v: "7 core offerings" },
          { k: "Partners", v: "AGRA, NGOs, governments" },
          { k: "Standards", v: "OECD DAC · SDG 2 · MEAL" },
        ]}
        visual={
          <Box bg="brand.ink" color="brand.paper" rounded="3xl" p={{ base: 7, md: 9 }} position="relative" overflow="hidden"
            boxShadow="0 30px 80px -30px rgba(11,20,17,0.5)">
            <Box position="absolute" right="-80px" top="-80px" w="240px" h="240px" rounded="full" bg="brand.accent" opacity={0.12} />
            <Flex justify="space-between" align="center" mb={6}>
              <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.accent">The menu</Text>
              <Text fontFamily="heading" fontStyle="italic" color="whiteAlpha.600">07 services</Text>
            </Flex>
            {services.map((s, i) => (
              <Flex key={s.title} align="center" gap={4} py={3} borderTop="1px solid" borderColor="whiteAlpha.200">
                <Flex w={9} h={9} rounded="full" bg={i === 0 ? "brand.accent" : "whiteAlpha.100"} color={i === 0 ? "brand.ink" : "brand.accent"}
                  align="center" justify="center" flexShrink={0}>
                  <Icon as={s.icon} boxSize="14px" />
                </Flex>
                <Text flex={1} fontFamily="heading" fontSize={{ base: "lg", md: "xl" }}>{s.title}</Text>
                <Text fontFamily="heading" fontStyle="italic" fontSize="sm" color="whiteAlpha.500">0{i + 1}</Text>
              </Flex>
            ))}
          </Box>
        }
        words={services.map((s) => s.title)}
      />

      {/* ── SERVICES (numbered rows) ─────────────────────────────── */}
      <Box py={SECTION_PY} bg="white">
        <Container maxW="container.xl">
          <SectionHeader index="01" eyebrow="What I offer" title={<>Seven ways I <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">help.</Box></>} />
          <Box borderTop="1px solid" borderColor="brand.ink">
            {services.map((s, i) => (
              <Reveal key={s.title}>
                <Grid
                  templateColumns={{ base: "1fr", lg: "80px 1fr 1fr" }}
                  gap={{ base: 5, lg: 12 }}
                  py={{ base: 10, md: 12 }}
                  borderBottom="1px solid"
                  borderColor="brand.border"
                >
                  <Flex align="center" gap={4} alignSelf="start">
                    <Text fontFamily="heading" fontStyle="italic" fontSize="2xl" color="brand.primary">0{i + 1}</Text>
                    <Box display={{ lg: "none" }}><IconTile icon={s.icon} /></Box>
                  </Flex>
                  <Box>
                    <Heading as="h3" fontSize={{ base: "3xl", md: "40px" }} fontWeight="600" letterSpacing="-0.03em" color="brand.ink" lineHeight="1.1">
                      {s.title}
                    </Heading>
                    <Text mt={4} fontSize="md" color="gray.600" lineHeight="1.8" maxW="460px">{s.description}</Text>
                  </Box>
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacingX={6} spacingY={4} alignSelf="center">
                    {s.deliverables.map((d) => (
                      <Flex key={d} gap={3} align="flex-start">
                        <Flex mt="3px" w={5} h={5} rounded="full" bg="brand.accent" align="center" justify="center" flexShrink={0}>
                          <Icon as={FaCheck} boxSize="9px" color="brand.ink" />
                        </Flex>
                        <Text fontSize="sm" color="gray.800" lineHeight="1.6">{d}</Text>
                      </Flex>
                    ))}
                  </SimpleGrid>
                </Grid>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── CLIENTS (dark) ───────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.forest" color="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader index="02" eyebrow="Clients & partners" title="Who I work with." dark />
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={0} borderTop="1px solid" borderLeft={{ md: "1px solid" }} borderColor="whiteAlpha.300">
            {clients.map((c) => (
              <Box key={c.name} p={{ base: 8, md: 12 }} borderBottom="1px solid" borderRight={{ md: "1px solid" }} borderColor="whiteAlpha.300"
                transition="background 0.3s" _hover={{ bg: "whiteAlpha.50" }}>
                <Heading as="h3" fontSize={{ base: "3xl", md: "44px" }} fontWeight="600" letterSpacing="-0.03em">{c.name}</Heading>
                <Text mt={2} fontSize="sm" fontWeight="600" color="brand.accent">{c.full}</Text>
                <Text mt={5} fontSize="md" color="whiteAlpha.700" lineHeight="1.8" maxW="460px">{c.description}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ── FRAMEWORKS ───────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader
            index="03"
            align="center"
            eyebrow="Standards"
            title={<>Frameworks &amp; <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">standards.</Box></>}
            lead="Work aligned with internationally recognised development and M&E standards."
          />
          <Flex wrap="wrap" justify="center" gap={3} maxW="1000px" mx="auto">
            {frameworks.map((f, i) => (
              <Text
                key={f} px={{ base: 5, md: 7 }} py={{ base: 3, md: 4 }} rounded="full"
                fontFamily="heading" fontSize={{ base: "lg", md: "2xl" }} fontStyle={i % 3 === 1 ? "italic" : "normal"}
                bg={i % 4 === 0 ? "brand.ink" : i % 4 === 2 ? "brand.accent" : "transparent"}
                color={i % 4 === 0 ? "brand.paper" : "brand.ink"}
                border="1px solid" borderColor="brand.ink"
              >
                {f}
              </Text>
            ))}
          </Flex>
        </Container>
      </Box>

      <CtaBig title="Need these capabilities" highlight="for your program?" />
    </Box>
  );
}
