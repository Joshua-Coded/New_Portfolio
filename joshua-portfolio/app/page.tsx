"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaDatabase,
  FaChartBar,
  FaUsers,
  FaSeedling,
  FaArrowRight,
} from "react-icons/fa";
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Flex,
  Grid,
  GridItem,
  HStack,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { TechMarquee } from "@/components/TechMarquee";
import {
  CtaBanner,
  IconTile,
  Reveal,
  SECTION_PY,
  SectionHeader,
  StatsStrip,
  cardStyle,
  HeroTexture,
  heroBase,
} from "@/components/ui";

const services = [
  {
    icon: FaSeedling,
    title: "Agricultural Technology",
    description:
      "Digital platforms and data systems that drive food security programs across Sub-Saharan Africa.",
  },
  {
    icon: FaDatabase,
    title: "Data & M&E Systems",
    description:
      "End-to-end monitoring frameworks and data pipelines that measure program performance at scale.",
  },
  {
    icon: FaChartBar,
    title: "Impact Analytics",
    description:
      "Translating complex agricultural data into evidence-based insights for decision-makers and donors.",
  },
  {
    icon: FaUsers,
    title: "Stakeholder Platforms",
    description:
      "Connecting governments, NGOs, development partners, and the private sector around shared data goals.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your program context, data landscape, and stakeholder needs through structured workshops.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Architect systems and frameworks precisely aligned to your development goals and organisational capacity.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Build, test, and deploy with thorough documentation and capacity-building support for your teams.",
  },
];

const impactStats = [
  { to: 9, suffix: "", label: "Deployed Platforms" },
  { to: 118, suffix: "+", label: "Countries Reached" },
  { to: 6000, suffix: "+", label: "Expected Attendees" },
  { to: 200, suffix: "+", label: "Certified Members" },
];

const featuredProjects = [
  {
    title: "AFSF Monitoring & Evaluation Platform",
    category: "M&E / Data Systems",
    summary: "CAADP-aligned commitment tracking for 65+ partner organisations.",
    image: "/projects/afsf-me-landing.png",
  },
  {
    title: "IDTM Rwanda",
    category: "Marketplace / Travel",
    summary: "A local tourism marketplace connecting travellers with Rwandan hosts.",
    image: "/projects/idtm-hero.png",
  },
  {
    title: "AFSF Community of Practice",
    category: "Community Platform",
    summary: "Thematic platforms for partners across Africa's food systems.",
    image: "/projects/thematic-platform.png",
  },
];

export default function Home() {
  return (
    <Box>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <Box position="relative" bg={heroBase} pt={{ base: 28, md: 40 }} pb={{ base: 16, md: 24 }} overflow="hidden">
        <HeroTexture />
        <Container maxW="container.xl" position="relative">
          <Grid templateColumns={{ base: "1fr", lg: "1fr 440px" }} gap={{ base: 12, lg: 16 }} alignItems="center">
            <GridItem>
              <Flex align="center" gap={2} mb={7}>
                <Box w={2} h={2} rounded="full" bg="brand.status" />
                <Text fontSize="sm" color="gray.600" fontWeight="500">
                  Available for engagements
                </Text>
              </Flex>
              <Heading
                as="h1"
                fontSize={{ base: "44px", md: "64px", lg: "72px" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.02"
                letterSpacing="-0.04em"
              >
                Building{" "}
                <Box as="span" color="brand.primary" fontStyle="italic">
                  Technology
                </Box>{" "}
                for Development Impact
              </Heading>
              <Text mt={7} fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="540px" lineHeight="1.7">
                IT Consultant at AGRA designing data systems, M&amp;E frameworks, and
                agricultural technology solutions across Africa.
              </Text>
              <HStack spacing={3} mt={10} flexWrap="wrap">
                <Button
                  as={Link} href="/expertise" size="lg" bg="brand.primary" color="white"
                  px={8} h="52px" fontSize="sm" fontWeight="600" rounded="full"
                  rightIcon={<FaArrowRight size={12} />}
                  _hover={{ bg: "brand.primaryLight", transform: "translateY(-2px)", boxShadow: "0 12px 32px rgba(4,120,87,0.3)" }}
                  transition="all 0.2s"
                >
                  View My Services
                </Button>
                <Button
                  as={Link} href="/contact" size="lg" variant="outline" borderColor="gray.300" color="gray.800" bg="whiteAlpha.700"
                  px={8} h="52px" fontSize="sm" fontWeight="600" rounded="full"
                  _hover={{ borderColor: "gray.900", bg: "white" }}
                  transition="all 0.2s"
                >
                  Get In Touch
                </Button>
              </HStack>
            </GridItem>

            <GridItem position="relative">
              {/* Ripple rings: a quiet, creative backdrop for the portrait */}
              {[560, 720, 880].map((d, i) => (
                <Box
                  key={d} position="absolute" top="50%" left="50%" w={`${d}px`} h={`${d}px`}
                  transform="translate(-50%, -50%)" rounded="full" pointerEvents="none"
                  border="1px solid" borderColor={`rgba(4,120,87,${0.16 - i * 0.04})`}
                  display={{ base: "none", lg: "block" }}
                />
              ))}
              <Box
                position="relative" rounded="3xl" overflow="hidden"
                h={{ base: "420px", md: "500px" }}
                boxShadow="0 30px 70px rgba(4,120,87,0.18), 0 10px 24px rgba(17,24,39,0.08)"
              >
                <Box
                  position="absolute" top={0} left={0} right={0} bottom="96px"
                  bgImage="url('/joshua-pavilion.jpg')" bgSize="cover" bgPosition="center 4%"
                />
                <Flex
                  position="absolute" left={0} right={0} bottom={0} h="96px"
                  bg="brand.navy" direction="column" justify="center" px={6}
                >
                  <Text fontSize="xs" fontWeight="700" color="brand.accent" letterSpacing="widest" textTransform="uppercase" mb={1}>
                    Africa Food Systems Forum
                  </Text>
                  <Text fontFamily="heading" fontSize="lg" color="white" lineHeight="1.3">
                    UAE–Africa Pavilion, Global Food Week 2026
                  </Text>
                </Flex>
              </Box>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      <TechMarquee />

      <StatsStrip stats={impactStats} bg="white" />

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#EAF3EE">
        <Container maxW="container.xl">
          <Flex justify="space-between" align={{ base: "flex-start", md: "flex-end" }} direction={{ base: "column", md: "row" }} gap={6}>
            <SectionHeader
              eyebrow="Services"
              title="How I Help Organisations"
              lead="Practical technology and data solutions for development programmes across Africa."
            />
            <ChakraLink
              as={Link} href="/expertise" display={{ base: "none", md: "inline-flex" }} alignItems="center" gap={2}
              mb={14} fontSize="sm" fontWeight="600" color="brand.primary" flexShrink={0}
              _hover={{ textDecoration: "none", gap: 3 }} transition="gap 0.15s"
            >
              All services <FaArrowRight size={11} />
            </ChakraLink>
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} {...cardStyle} p={{ base: 7, md: 9 }}>
                <IconTile icon={s.icon} />
                <Heading as="h3" mt={6} fontSize="2xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                  {s.title}
                </Heading>
                <Text mt={3} color="gray.600" fontSize="md" lineHeight="1.75" maxW="460px">
                  {s.description}
                </Text>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ── PROCESS ──────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <SectionHeader
            eyebrow="Approach"
            title="How I Work"
            lead="Every engagement follows a structured methodology designed to deliver measurable outcomes — from the first workshop to the final handover."
          />
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 10, md: 12 }}>
            {processSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08} borderTop="2px solid" borderColor="brand.primary" pt={8}>
                <Text fontFamily="heading" fontSize="5xl" fontWeight="600" color="brand.primary" lineHeight="1" letterSpacing="-0.03em">
                  {step.number}
                </Text>
                <Heading as="h3" mt={6} fontSize="2xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em">
                  {step.title}
                </Heading>
                <Text mt={3} fontSize="md" color="gray.600" lineHeight="1.75">
                  {step.description}
                </Text>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* ── FEATURED PROJECTS ───────────────────────────────────── */}
      <Box py={SECTION_PY} bg="#EAF3EE">
        <Container maxW="container.xl">
          <Flex justify="space-between" align={{ base: "flex-start", md: "flex-end" }} direction={{ base: "column", md: "row" }} gap={6}>
            <SectionHeader
              eyebrow="Live Platforms"
              title="9 Deployed Projects"
              lead="A selection of platforms built for organisations across Africa."
            />
            <ChakraLink
              as={Link} href="/projects" display="inline-flex" alignItems="center" gap={2}
              mb={{ base: 8, md: 14 }} fontSize="sm" fontWeight="600" color="brand.primary" flexShrink={0}
              _hover={{ textDecoration: "none", gap: 3 }} transition="gap 0.15s"
            >
              View all projects <FaArrowRight size={11} />
            </ChakraLink>
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
            {featuredProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <Box as={Link} href="/projects" display="block" {...cardStyle} p={0} overflow="hidden" h="full">
                  <Box position="relative" h="210px" bg="gray.100" borderBottom="1px solid" borderColor="brand.border">
                    <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "cover", objectPosition: "top" }} />
                  </Box>
                  <Box p={7}>
                    <Text fontSize="xs" fontWeight="700" color="brand.primary" letterSpacing="wider" textTransform="uppercase">
                      {p.category}
                    </Text>
                    <Heading as="h3" mt={3} fontSize="xl" fontWeight="700" color="gray.900" letterSpacing="-0.02em" lineHeight="1.3">
                      {p.title}
                    </Heading>
                    <Text mt={2} fontSize="sm" color="gray.600" lineHeight="1.7">
                      {p.summary}
                    </Text>
                  </Box>
                </Box>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <CtaBanner bg="#F5F7F6" />
    </Box>
  );
}
