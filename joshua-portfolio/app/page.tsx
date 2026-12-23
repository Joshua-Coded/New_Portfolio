"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaArrowUp } from "react-icons/fa";
import { Box, Container, Heading, Text, Button, Flex, Grid, GridItem, SimpleGrid } from "@chakra-ui/react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HorizontalScroll, ParallaxImage, ScrollAway, ScrollText } from "@/components/motion";
import { CtaBig, Eyebrow, Reveal, RotatingBadge, SECTION_PY, SectionHeader, WordMarquee } from "@/components/ui";

const services = [
  {
    title: "Agricultural Technology",
    description:
      "Digital platforms and data systems that drive food security programs across Sub-Saharan Africa.",
  },
  {
    title: "Data & M&E Systems",
    description:
      "End-to-end monitoring frameworks and data pipelines that measure program performance at scale.",
  },
  {
    title: "Impact Analytics",
    description:
      "Translating complex agricultural data into evidence-based insights for decision-makers and donors.",
  },
  {
    title: "Stakeholder Platforms",
    description:
      "Connecting governments, NGOs, development partners, and the private sector around shared data goals.",
  },
  {
    title: "Research & Development",
    description:
      "Social media analysis and applied research that turn institutional data into direction for what to build next.",
  },
];

const processSteps = [
  {
    title: "Discovery",
    description:
      "Understand your program context, data landscape, and stakeholder needs through structured workshops.",
  },
  {
    title: "Design",
    description:
      "Architect systems and frameworks precisely aligned to your development goals and organisational capacity.",
  },
  {
    title: "Deliver",
    description:
      "Build, test, and deploy with thorough documentation and capacity-building support for your teams.",
  },
];

const featured = [
  { title: "AFSF Monitoring & Evaluation Platform", category: "M&E / Data Systems", image: "/projects/afsf-me-landing.png" },
  { title: "IDTM Rwanda", category: "Marketplace / Travel", image: "/projects/idtm-hero.png" },
  { title: "AFSF Community of Practice", category: "Community Platform", image: "/projects/thematic-platform.png" },
  { title: "Africa Food Systems Forum 2026", category: "Event Platform", image: "/projects/event-registration.png.png" },
  { title: "AFSF Food Safety Certification", category: "Certification Platform", image: "/projects/food-certification.png" },
  { title: "African Food Systems DealRoom", category: "FinTech / Investment", image: "/projects/deal-room-hero.png" },
  { title: "HavenBridge Development", category: "Property Development", image: "/projects/haven-bridge.png" },
  { title: "Zana", category: "Task Marketplace", image: "/projects/zana-hero.png" },
  { title: "Swift Trading Services", category: "Corporate Platform", image: "/projects/swift-trading.png" },
];

const tools = ["Python", "Next.js", "PostgreSQL", "Power BI", "KoboToolbox", "DHIS2", "ODK", "Docker", "AWS", "TypeScript"];

/** Tiny decorative bar chart — a nod to the data/M&E work. */
function MiniBars({ color }: { color: string }) {
  const bars = [28, 44, 36, 58, 50, 72, 64, 88];
  return (
    <Flex align="flex-end" gap="6px" h="88px">
      {bars.map((h, i) => (
        <Box key={i} w="10px" h={`${h}%`} bg={color} rounded="full" opacity={0.35 + i * 0.08} />
      ))}
    </Flex>
  );
}

export default function Home() {
  return (
    <Box>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <Box bg="brand.paper" pt={{ base: 24, md: 36 }} pb={{ base: 14, md: 20 }} position="relative" overflow="hidden">
        <Container maxW="container.xl">
          <Flex justify="space-between" align="center" mb={{ base: 8, md: 12 }} display={{ base: "none", lg: "flex" }}>
            <Eyebrow index="01" label="IT Consultant · AGRA" />
            <Flex align="center" gap={2} display={{ base: "none", md: "flex" }}>
              <Box w={2} h={2} rounded="full" bg="brand.status" />
              <Text fontSize="sm" color="gray.600" fontWeight="500">Kigali, Rwanda — available for engagements</Text>
            </Flex>
          </Flex>

          <Grid templateColumns={{ base: "1fr", lg: "1.35fr 0.65fr" }} gap={{ base: 12, lg: 12 }} alignItems="end">
            <GridItem as={ScrollAway} distance={90}>
              <Box display={{ base: "block", lg: "none" }} mb={6}><Eyebrow index="01" label="IT Consultant · AGRA" /></Box>
              <Heading
                as="h1"
                fontSize={{ base: "60px", md: "104px", xl: "128px" }}
                fontWeight="700"
                color="brand.ink"
                lineHeight="0.9"
                letterSpacing="-0.055em"
              >
                Building
                <br />
                <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">technology</Box>
                <br />
                for impact.
              </Heading>
              <Text mt={{ base: 8, md: 10 }} fontSize={{ base: "lg", md: "xl" }} color="gray.700" maxW="560px" lineHeight="1.65">
                IT Consultant at AGRA designing data systems, M&amp;E frameworks, and agricultural
                technology solutions across Africa.
              </Text>
              <Flex gap={3} mt={10} wrap="wrap">
                <Button
                  as={Link} href="/projects" h="56px" px={8} rounded="full" bg="brand.ink" color="brand.paper"
                  fontSize="sm" fontWeight="600" rightIcon={<FaArrowRight size={12} />}
                  _hover={{ bg: "brand.primary", transform: "translateY(-2px)" }} transition="all 0.2s"
                >
                  See my work
                </Button>
                <Button
                  as={Link} href="/contact" h="56px" px={8} rounded="full" variant="outline" borderColor="brand.ink"
                  color="brand.ink" fontSize="sm" fontWeight="600"
                  _hover={{ bg: "brand.accent", borderColor: "brand.accent" }} transition="all 0.2s"
                >
                  Get in touch
                </Button>
              </Flex>
            </GridItem>

            <GridItem position="relative" order={{ base: -1, lg: 0 }}>
              <Box position="relative" rounded="3xl" overflow="hidden" h={{ base: "440px", md: "560px" }} bg="brand.mint">
                <Box position="absolute" top={0} left={0} right={0} bottom="104px"><ParallaxImage src="/joshua-pavilion.jpg" pos="center top" alt="Joshua at the UAE–Africa Pavilion" /></Box>
                <Flex position="absolute" left={0} right={0} bottom={0} h="104px" bg="brand.ink" direction="column" justify="center" px={6} color="white">
                  <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.accent">
                    Africa Food Systems Forum
                  </Text>
                  <Text mt={1} fontFamily="heading" fontSize="lg" lineHeight="1.3">
                    UAE–Africa Pavilion, Global Food Week 2026
                  </Text>
                </Flex>
              </Box>
              <Box position="absolute" top={{ base: "-28px", lg: "-48px" }} right={{ base: "-6px", lg: "auto" }} left={{ base: "auto", lg: "-56px" }}>
                <RotatingBadge text="Available for engagements • Kigali • " size={128} center={<FaArrowUp style={{ transform: "rotate(45deg)" }} />} />
              </Box>
            </GridItem>
          </Grid>

          {/* Fact strip */}
          <SimpleGrid columns={{ base: 1, md: 3 }} mt={{ base: 14, md: 20 }} borderTop="1px solid" borderColor="brand.ink">
            {[
              { k: "Currently", v: "IT Consultant, AGRA" },
              { k: "Based in", v: "Kigali, Rwanda" },
              { k: "Focus", v: "Data · M&E · AgriTech · R&D" },
            ].map((f, i) => (
              <Box key={f.k} pt={5} pb={{ base: 4, md: 0 }} pl={{ md: i ? 8 : 0 }}
                borderLeft={{ md: i ? "1px solid" : "none" }} borderColor="brand.border">
                <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="gray.500">{f.k}</Text>
                <Text mt={1} fontFamily="heading" fontSize="xl" color="brand.ink">{f.v}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <WordMarquee words={["Data Systems", "M&E Frameworks", "Agricultural Technology", "Impact Analytics", "Research & Development", "Stakeholder Platforms"]} />

      {/* ── AT A GLANCE (bento) ──────────────────────────────────── */}
      <Box id="impact" py={SECTION_PY} bg="brand.paper">
        <Container maxW="container.xl">
          <SectionHeader index="02" eyebrow="At a glance" title={<>Impact, <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">in numbers.</Box></>} />
          <Grid
            gap={5}
            templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }}
            templateAreas={{
              base: `"a" "b" "c" "d" "e" "f"`,
              md: `"a a b c" "a a d d" "e f f f"`,
            }}
          >
            <GridItem area="a" bg="brand.forest" color="brand.paper" rounded="3xl" p={{ base: 8, md: 10 }}
              display="flex" flexDirection="column" justifyContent="space-between" minH={{ md: "440px" }}>
              <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.accent">
                AFS Forum 2026
              </Text>
              <Box>
                <MiniBars color="#C6F35E" />
                <Text mt={8} fontFamily="heading" fontSize={{ base: "64px", md: "104px" }} fontWeight="600" lineHeight="0.9" letterSpacing="-0.04em" color="brand.accent">
                  <AnimatedCounter to={6000} suffix="+" />
                </Text>
                <Text mt={3} fontSize="lg" color="whiteAlpha.800">Expected attendees</Text>
              </Box>
            </GridItem>

            <GridItem area="b" bg="white" rounded="3xl" p={8} border="1px solid" borderColor="brand.border">
              <Text fontFamily="heading" fontSize="56px" fontWeight="600" lineHeight="1" letterSpacing="-0.04em" color="brand.ink">
                <AnimatedCounter to={118} suffix="+" />
              </Text>
              <Text mt={3} color="gray.600">Countries reached</Text>
            </GridItem>

            <GridItem area="c" bg="brand.accent" rounded="3xl" p={8} position="relative">
              <Text fontFamily="heading" fontSize="56px" fontWeight="600" lineHeight="1" letterSpacing="-0.04em" color="brand.ink">
                <AnimatedCounter to={9} />
              </Text>
              <Text mt={3} color="brand.ink">Deployed platforms</Text>
              <Flex as={Link} href="/projects" position="absolute" top={6} right={6} w={10} h={10} rounded="full" bg="brand.ink"
                color="brand.accent" align="center" justify="center" aria-label="View projects"
                _hover={{ transform: "rotate(-45deg)" }} transition="transform 0.25s">
                <FaArrowRight size={12} />
              </Flex>
            </GridItem>

            <GridItem area="d" rounded="3xl" overflow="hidden" position="relative" minH="220px">
              <ParallaxImage src="/Joshua_Alana.jpg" pos="center 25%" alt="Joshua Alana" />
              <Box position="absolute" inset={0} bgGradient="linear(to-r, rgba(11,20,17,0.75), transparent 70%)" />
              <Box position="absolute" left={8} bottom={7} color="white">
                <Text fontFamily="heading" fontSize="2xl">Joshua Alana</Text>
                <Text fontSize="sm" color="whiteAlpha.800">IT Consultant &amp; Software Engineer</Text>
              </Box>
            </GridItem>

            <GridItem area="e" bg="white" rounded="3xl" p={8} border="1px solid" borderColor="brand.border">
              <Text fontFamily="heading" fontSize="56px" fontWeight="600" lineHeight="1" letterSpacing="-0.04em" color="brand.ink">
                <AnimatedCounter to={200} suffix="+" />
              </Text>
              <Text mt={3} color="gray.600">Certified members</Text>
            </GridItem>

            <GridItem area="f" bg="brand.ink" color="brand.paper" rounded="3xl" p={{ base: 8, md: 10 }}
              display="flex" flexDirection="column" justifyContent="center">
              <ScrollText fontFamily="heading" fontStyle="italic" fontSize={{ base: "xl", md: "3xl" }} lineHeight="1.35"
                text="“Technology that does not serve people and communities is just expensive noise.”" />
              <Text mt={4} fontSize="sm" fontWeight="600" color="brand.accent">— Joshua Alana</Text>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* ── SERVICES (numbered editorial list) ───────────────────── */}
      <Box id="services" py={SECTION_PY} bg="white">
        <Container maxW="container.xl">
          <SectionHeader
            index="03"
            eyebrow="Services"
            title="How I help organisations."
            lead="Practical technology and data solutions for development programmes across Africa."
            action={{ label: "All services", href: "/expertise" }}
          />
          <Box borderTop="1px solid" borderColor="brand.ink">
            {services.map((s, i) => (
              <Grid
                key={s.title} as={Link} href="/expertise" role="group"
                templateColumns={{ base: "48px 1fr", md: "80px 1.1fr 1fr 56px" }}
                gap={{ base: 4, md: 8 }} alignItems="center"
                py={{ base: 7, md: 9 }} px={{ md: 4 }} borderBottom="1px solid" borderColor="brand.border"
                transition="all 0.3s" _hover={{ bg: "brand.mint", px: { md: 8 } }}
              >
                <Text fontFamily="heading" fontStyle="italic" fontSize={{ base: "xl", md: "2xl" }} color="brand.primary">
                  0{i + 1}
                </Text>
                <Heading as="h3" fontSize={{ base: "2xl", md: "40px" }} fontWeight="600" letterSpacing="-0.03em" color="brand.ink">
                  {s.title}
                </Heading>
                <Text display={{ base: "none", md: "block" }} color="gray.600" lineHeight="1.7">{s.description}</Text>
                <Flex display={{ base: "none", md: "flex" }} w={12} h={12} rounded="full" border="1px solid" borderColor="brand.ink"
                  align="center" justify="center" transition="all 0.3s"
                  _groupHover={{ bg: "brand.ink", color: "brand.accent", transform: "rotate(-45deg)" }}>
                  <FaArrowRight size={13} />
                </Flex>
              </Grid>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── SELECTED WORK ──────────────────────────────────────── */}
      <Box id="work">
      {/* Desktop: pinned gallery — vertical scroll drives horizontal travel */}
      <Box bg="brand.paper" display={{ base: "none", lg: "block" }}>
        <HorizontalScroll
          header={
            <Container maxW="container.xl" mb={10}>
              <SectionHeader
                index="04" eyebrow="Selected work" mb={0}
                title={<>9 platforms, <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">live across Africa.</Box></>}
                action={{ label: "All projects", href: "/projects" }}
              />
            </Container>
          }
        >
          <Flex gap={8} pl="max(16px, calc((100vw - 1280px) / 2 + 16px))" pr="10vw" align="flex-start">
            {featured.map((p, i) => (
              <Box key={p.title} as={Link} href="/projects" role="group" display="block" flexShrink={0}
                w={i % 3 === 0 ? "min(620px, 46vw)" : "min(460px, 36vw)"} mt={i % 2 ? "48px" : 0}>
                <Box position="relative" rounded="3xl" overflow="hidden" bg="brand.mint" h="min(44vh, 420px)">
                  <Box position="absolute" inset={0} transition="transform 0.6s ease" _groupHover={{ transform: "scale(1.05)" }}>
                    <Image src={p.image} alt={p.title} fill sizes="620px" style={{ objectFit: "cover", objectPosition: "top" }} />
                  </Box>
                  <Flex position="absolute" bottom={5} right={5} w={12} h={12} rounded="full" bg="brand.accent" color="brand.ink"
                    align="center" justify="center" opacity={0} transform="scale(0.6)" transition="all 0.3s"
                    _groupHover={{ opacity: 1, transform: "scale(1) rotate(-45deg)" }}>
                    <FaArrowRight size={14} />
                  </Flex>
                </Box>
                <Flex mt={4} justify="space-between" align="flex-start" gap={4}>
                  <Box>
                    <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.primary">{p.category}</Text>
                    <Heading as="h3" mt={1} fontSize="2xl" fontWeight="600" letterSpacing="-0.03em" color="brand.ink">{p.title}</Heading>
                  </Box>
                  <Text fontFamily="heading" fontStyle="italic" fontSize="xl" color="gray.400">0{i + 1}</Text>
                </Flex>
              </Box>
            ))}
            <Flex as={Link} href="/projects" flexShrink={0} w="min(360px, 30vw)" h="min(44vh, 420px)" rounded="3xl" bg="brand.ink"
              color="brand.paper" direction="column" justify="space-between" p={10} role="group" _hover={{ bg: "brand.forest" }} transition="background 0.3s">
              <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.accent">The full archive</Text>
              <Box>
                <Heading as="h3" fontSize="48px" fontWeight="700" letterSpacing="-0.04em" lineHeight="1">
                  See every <Box as="span" fontStyle="italic" fontWeight="500" color="brand.accent">project</Box>
                </Heading>
                <Flex mt={8} w={14} h={14} rounded="full" bg="brand.accent" color="brand.ink" align="center" justify="center"
                  transition="transform 0.3s" _groupHover={{ transform: "rotate(-45deg)" }}>
                  <FaArrowRight size={16} />
                </Flex>
              </Box>
            </Flex>
          </Flex>
        </HorizontalScroll>
      </Box>

      {/* Mobile / tablet: swipeable snap carousel */}
      <Box py={SECTION_PY} bg="brand.paper" display={{ base: "block", lg: "none" }}>
        <Container maxW="container.xl">
          <SectionHeader
            index="04" eyebrow="Selected work"
            title={<>9 platforms, <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">live across Africa.</Box></>}
            action={{ label: "All projects", href: "/projects" }}
          />
        </Container>
        <Flex gap={4} overflowX="auto" px={4} pb={4}
          sx={{ scrollSnapType: "x mandatory", scrollPaddingLeft: "16px", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
          {featured.map((p, i) => (
            <Box key={p.title} as={Link} href="/projects" flexShrink={0} w="82vw" maxW="420px" sx={{ scrollSnapAlign: "start" }}>
              <Box position="relative" rounded="2xl" overflow="hidden" bg="brand.mint" h="240px">
                <Image src={p.image} alt={p.title} fill sizes="82vw" style={{ objectFit: "cover", objectPosition: "top" }} />
              </Box>
              <Text mt={4} fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="brand.primary">
                0{i + 1} · {p.category}
              </Text>
              <Heading as="h3" mt={1} fontSize="xl" fontWeight="600" letterSpacing="-0.02em" color="brand.ink">{p.title}</Heading>
            </Box>
          ))}
        </Flex>
        <Text textAlign="center" mt={4} fontSize="xs" color="gray.500" letterSpacing="0.1em">SWIPE →</Text>
      </Box>

      </Box>

      {/* ── PROCESS ──────────────────────────────────────────────── */}
      <Box py={SECTION_PY} bg="brand.mint">
        <Container maxW="container.xl">
          <SectionHeader
            index="05"
            eyebrow="Approach"
            title="How I work."
            lead="Every engagement follows a structured methodology designed to deliver measurable outcomes — from the first workshop to the final handover."
          />
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 12, md: 10 }} position="relative">
            <Box display={{ base: "none", md: "block" }} position="absolute" top="34px" left="0" right="0" h="1px" bg="brand.ink" opacity={0.2} />
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} position="relative">
                <Flex w="68px" h="68px" rounded="full" bg={i === 1 ? "brand.ink" : "brand.paper"} color={i === 1 ? "brand.accent" : "brand.ink"}
                  border="1px solid" borderColor="brand.ink" align="center" justify="center"
                  fontFamily="heading" fontStyle="italic" fontSize="2xl" position="relative">
                  0{i + 1}
                </Flex>
                <Heading as="h3" mt={8} fontSize={{ base: "3xl", md: "40px" }} fontWeight="600" letterSpacing="-0.03em" color="brand.ink">
                  {step.title}
                </Heading>
                <Text mt={4} fontSize="md" color="gray.700" lineHeight="1.75" maxW="340px">{step.description}</Text>
              </Reveal>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <WordMarquee words={tools} tone="lime" size="md" />

      <CtaBig />
    </Box>
  );
}
