"use client";

import Link from "next/link";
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
  VStack,
  SimpleGrid,
  Icon,
  Flex,
  Grid,
  GridItem,
  HStack,
  Badge,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TechMarquee } from "@/components/TechMarquee";

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);
const MotionSimpleGrid = motion(SimpleGrid);
const MotionGrid = motion(Grid);
const MotionVStack = motion(VStack);

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const staggerFast = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const heroStagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const services = [
  {
    icon: FaSeedling,
    title: "Agricultural Technology",
    description:
      "Digital platforms and data systems that drive food security programs across Sub-Saharan Africa.",
    accent: "brand.primaryLight",
    accentBg: "rgba(94,142,69,0.1)",
    link: "/expertise",
  },
  {
    icon: FaDatabase,
    title: "Data & M&E Systems",
    description:
      "End-to-end monitoring frameworks and data pipelines that measure program performance at scale.",
    accent: "brand.secondaryLight",
    accentBg: "rgba(217,137,63,0.1)",
    link: "/expertise",
  },
  {
    icon: FaChartBar,
    title: "Impact Analytics",
    description:
      "Translating complex agricultural data into evidence-based insights for decision-makers and donors.",
    accent: "#A78BFA",
    accentBg: "rgba(167,139,250,0.1)",
    link: "/expertise",
  },
  {
    icon: FaUsers,
    title: "Stakeholder Platforms",
    description:
      "Connecting governments, NGOs, development partners, and the private sector around shared data goals.",
    accent: "#FBBF24",
    accentBg: "rgba(251,191,36,0.1)",
    link: "/expertise",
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

export default function Home() {
  return (
    <Box>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <Box
        position="relative"
        bg="#F8F7F4"
        pt={{ base: 28, md: 36 }}
        pb={{ base: 20, md: 28 }}
        overflow="hidden"
      >
        <Box
          position="absolute" inset={0}
          bgImage="radial-gradient(ellipse 80% 60% at 60% 0%, rgba(71,117,52,0.09) 0%, transparent 60%),
                   radial-gradient(ellipse 50% 40% at 10% 80%, rgba(184,69,58,0.08) 0%, transparent 55%)"
          pointerEvents="none"
        />
        <Box
          position="absolute" inset={0}
          bgImage="linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px),
                   linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)"
          bgSize="60px 60px"
          pointerEvents="none"
        />

        <Container maxW="container.xl" position="relative">
          <Grid
            templateColumns={{ base: "1fr", lg: "1fr 420px" }}
            gap={16}
            alignItems="center"
          >
            {/* LEFT */}
            <GridItem>
              <MotionVStack
                align="flex-start"
                spacing={0}
                initial="hidden"
                animate="show"
                variants={heroStagger}
              >
                <MotionBox variants={fadeUp} mb={7}>
                  <Flex align="center" gap={2}>
                    <Box w={2} h={2} rounded="full" bg="brand.status" flexShrink={0}
                      sx={{ animation: "pulse 2s infinite" }}
                    />
                    <Text fontSize="sm" color="gray.600" fontWeight="500">
                      Available for engagements
                    </Text>
                  </Flex>
                </MotionBox>

                <MotionBox variants={fadeUp} mb={7}>
                  <Heading
                    as="h1"
                    fontSize={{ base: "4xl", md: "58px", lg: "68px" }}
                    fontWeight="800"
                    color="gray.900"
                    lineHeight="1.05"
                    letterSpacing="-0.03em"
                  >
                    Building{" "}
                    <Box as="span" color="brand.primary" fontStyle="italic">
                      Technology
                    </Box>
                    {" "}for{"\n"}Development Impact
                  </Heading>
                </MotionBox>

                <MotionBox variants={fadeUp} mb={10}>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color="gray.600"
                    maxW="520px"
                    lineHeight="1.8"
                  >
                    IT Consultant at AGRA designing data systems, M&amp;E
                    frameworks, and agricultural technology solutions across Africa.
                  </Text>
                </MotionBox>

                <MotionBox variants={fadeUp}>
                  <HStack spacing={3} flexWrap="wrap">
                    <Button
                      as={Link}
                      href="/expertise"
                      size="lg"
                      bgGradient="linear(135deg, brand.primary, brand.primaryLight)"
                      color="white"
                      px={8}
                      h="52px"
                      fontSize="sm"
                      fontWeight="600"
                      _hover={{
                        bgGradient: "linear(135deg, brand.primaryDark, brand.primary)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 12px 32px rgba(71,117,52,0.4)",
                      }}
                      transition="all 0.2s"
                      rightIcon={<FaArrowRight size={12} />}
                    >
                      View My Services
                    </Button>
                    <Button
                      as={Link}
                      href="/contact"
                      size="lg"
                      variant="outline"
                      borderColor="gray.300"
                      color="gray.700"
                      px={8}
                      h="52px"
                      fontSize="sm"
                      fontWeight="600"
                      _hover={{
                        borderColor: "gray.400",
                        color: "gray.900",
                        bg: "gray.50",
                      }}
                      transition="all 0.2s"
                    >
                      Get In Touch
                    </Button>
                  </HStack>
                </MotionBox>
              </MotionVStack>
            </GridItem>

            {/* RIGHT: Portrait */}
            <GridItem display={{ base: "none", lg: "block" }}>
              <MotionBox
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] } as any}
                position="relative"
              >
                {/* Ambient glow */}
                <Box
                  position="absolute" top="-50px" right="-50px"
                  w="240px" h="240px" rounded="full"
                  bg="brand.primary" opacity={0.14} filter="blur(70px)"
                  pointerEvents="none"
                />
                <Box
                  position="absolute" bottom="-30px" left="-30px"
                  w="200px" h="200px" rounded="full"
                  bg="brand.secondary" opacity={0.12} filter="blur(60px)"
                  pointerEvents="none"
                />

                {/* Offset outline frame — creative depth layer */}
                <Box
                  position="absolute" inset="16px"
                  border="1px solid rgba(15,23,42,0.1)"
                  rounded="3xl"
                  transform="rotate(3deg)"
                  pointerEvents="none"
                />

                {/* Portrait frame */}
                <MotionBox
                  position="relative"
                  rounded="3xl"
                  overflow="hidden"
                  h={{ lg: "460px", xl: "500px" }}
                  border="1px solid rgba(15,23,42,0.08)"
                  boxShadow="0 30px 70px rgba(15,23,42,0.18)"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" } as any}
                >
                  <Box
                    position="absolute" inset={0}
                    bgImage="url('/joshua-pavilion.jpg')"
                    bgSize="cover"
                    bgPosition="center 30%"
                  />
                  <Box
                    position="absolute" inset={0}
                    bgGradient="linear(to-b, transparent 50%, rgba(30,45,38,0.85))"
                    pointerEvents="none"
                  />
                  <Box
                    position="absolute" inset={0}
                    bgGradient="linear(180deg, rgba(71,117,52,0.18) 0%, transparent 35%)"
                    pointerEvents="none"
                  />
                  {/* Event caption */}
                  <Box position="absolute" left={6} right={6} bottom={7}>
                    <Text
                      fontSize="xs" fontWeight="700" color="brand.accent"
                      letterSpacing="widest" textTransform="uppercase" mb={1}
                    >
                      Africa Food Systems Forum
                    </Text>
                    <Text fontFamily="heading" fontSize="lg" color="white" lineHeight="1.3">
                      UAE–Africa Pavilion, Global Food Week 2026
                    </Text>
                  </Box>
                  {/* Brand-gradient accent line — echoes the logo's arcs */}
                  <Box
                    position="absolute" bottom={0} left={0} right={0} h="4px"
                    bgGradient="linear(90deg, brand.secondary, brand.secondaryLight, brand.accent, brand.primaryLight)"
                  />
                </MotionBox>

                {/* Rotated gradient chip — decorative signature mark */}
                <Box
                  position="absolute" top="-18px" left="-18px"
                  w="52px" h="52px"
                  bgGradient="linear(135deg, brand.primaryLight, brand.secondaryLight)"
                  rounded="xl"
                  transform="rotate(12deg)"
                  boxShadow="0 14px 34px rgba(217,137,63,0.35)"
                />
              </MotionBox>
            </GridItem>
          </Grid>
        </Container>
      </Box>

      {/* ── TECH MARQUEE ─────────────────────────────────────────── */}
      <TechMarquee />

      {/* ── IMPACT STATS ─────────────────────────────────────────── */}
      <Box py={20} bg="#F8F7F4">
        <Container maxW="container.xl">
          <MotionSimpleGrid
            columns={{ base: 2, md: 4 }}
            spacing={{ base: 10, md: 8 }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerFast}
          >
            {impactStats.map((stat) => (
              <MotionBox key={stat.label} variants={fadeUp} textAlign="center">
                <Text
                  fontFamily="heading"
                  fontSize={{ base: "4xl", md: "52px" }}
                  fontWeight="600"
                  color="gray.900"
                  letterSpacing="-0.02em"
                  lineHeight="1"
                  mb={2}
                >
                  <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                </Text>
                <Text fontSize="sm" color="gray.600" fontWeight="500">
                  {stat.label}
                </Text>
              </MotionBox>
            ))}
          </MotionSimpleGrid>
        </Container>
      </Box>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <Box py={24} bg="#F8F7F4">
        <Container maxW="container.xl">
          <MotionBox
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            mb={14}
          >
            <MotionBox variants={fadeUp}>
              <VStack align="flex-start" spacing={3}>
                <Text fontSize="xs" fontWeight="700" color="brand.primary"
                  letterSpacing="widest" textTransform="uppercase">
                  Services
                </Text>
                <Heading
                  as="h2"
                  fontSize={{ base: "3xl", md: "44px" }}
                  fontWeight="800"
                  color="gray.900"
                  letterSpacing="-0.03em"
                  lineHeight="1.1"
                >
                  How I Help Organisations
                </Heading>
                <Text fontSize="md" color="gray.500" maxW="480px" lineHeight="1.8" pt={1}>
                  Practical technology and data solutions for development
                  programmes across Africa.
                </Text>
              </VStack>
            </MotionBox>
          </MotionBox>

          <MotionSimpleGrid
            columns={{ base: 1, md: 2 }}
            spacing={5}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            {services.map((s) => (
              <MotionBox
                key={s.title}
                variants={fadeUp}
                bg="white"
                borderWidth={1}
                borderColor="brand.border"
                rounded="2xl"
                p={7}
                transition="all 0.25s"
                _hover={{
                  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                  transform: "translateY(-4px)",
                  borderColor: "brand.border",
                }}
              >
                <Flex
                  w="48px" h="48px" rounded="xl"
                  bg={s.accentBg}
                  align="center" justify="center" mb={5}
                  border="1px solid"
                  borderColor={s.accentBg}
                >
                  <Icon as={s.icon} boxSize={5} color={s.accent} />
                </Flex>
                <Heading as="h3" fontSize="md" fontWeight="700" color="gray.900" mb={2}>
                  {s.title}
                </Heading>
                <Text color="gray.500" fontSize="sm" lineHeight="1.8" mb={5}>
                  {s.description}
                </Text>
                <Flex
                  as={Link} href={s.link}
                  align="center" gap={1.5}
                  color={s.accent} fontSize="sm" fontWeight="600"
                  _hover={{ textDecoration: "none", gap: 3 }}
                  transition="gap 0.15s"
                >
                  Learn more <FaArrowRight size={11} />
                </Flex>
              </MotionBox>
            ))}
          </MotionSimpleGrid>
        </Container>
      </Box>

      {/* ── PROCESS ──────────────────────────────────────────────── */}
      <Box py={24} bg="white">
        <Container maxW="container.xl">
          <MotionGrid
            templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
            gap={16}
            alignItems="center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <GridItem>
              <MotionBox variants={fadeUp}>
                <Text fontSize="xs" fontWeight="700" color="brand.primary"
                  letterSpacing="widest" textTransform="uppercase" mb={4}>
                  Approach
                </Text>
                <Heading
                  as="h2"
                  fontSize={{ base: "3xl", md: "44px" }}
                  fontWeight="800"
                  color="gray.900"
                  letterSpacing="-0.03em"
                  lineHeight="1.1"
                  mb={5}
                >
                  How I Work
                </Heading>
                <Text fontSize="md" color="gray.500" lineHeight="1.9" maxW="400px">
                  Every engagement follows a structured methodology designed to
                  deliver measurable outcomes — from the first workshop to the
                  final handover.
                </Text>
              </MotionBox>
            </GridItem>

            <GridItem>
              <VStack spacing={5} align="stretch">
                {processSteps.map((step, i) => (
                  <MotionBox
                    key={step.number}
                    variants={fadeUp}
                    custom={i}
                  >
                    <Flex
                      gap={5}
                      p={6}
                      bg="gray.50"
                      rounded="xl"
                      borderWidth={1}
                      borderColor="brand.border"
                      align="flex-start"
                      transition="all 0.2s"
                      _hover={{ bg: "white", boxShadow: "0 8px 32px rgba(0,0,0,0.06)", borderColor: "brand.border" }}
                    >
                      <Flex
                        w={10} h={10} rounded="full"
                        bgGradient="linear(135deg, brand.primary, brand.primaryLight)"
                        align="center" justify="center" flexShrink={0}
                      >
                        <Text fontSize="xs" fontWeight="800" color="white">
                          {step.number}
                        </Text>
                      </Flex>
                      <Box>
                        <Text fontWeight="700" color="gray.900" fontSize="md" mb={1}>
                          {step.title}
                        </Text>
                        <Text fontSize="sm" color="gray.500" lineHeight="1.8">
                          {step.description}
                        </Text>
                      </Box>
                    </Flex>
                  </MotionBox>
                ))}
              </VStack>
            </GridItem>
          </MotionGrid>
        </Container>
      </Box>

      {/* ── LIVE WORK ── */}
      <Box py={20} bg="brand.navy" borderTop="1px solid rgba(255,255,255,0.05)">
        <Container maxW="container.xl">
          <MotionFlex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'center' }}
            justify="space-between"
            gap={6}
            mb={10}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 } as any}
          >
            <Box>
              <Text fontSize="xs" fontWeight="700" color="brand.primaryTint" letterSpacing="widest" textTransform="uppercase" mb={3}>Live Platforms</Text>
              <Heading as="h2" fontSize={{ base: '3xl', md: '44px' }} fontWeight="800" color="white" letterSpacing="-0.03em">
                9 Deployed Projects
              </Heading>
            </Box>
            <ChakraLink as={Link} href="/projects" display="inline-flex" alignItems="center" gap={2} color="gray.400" fontSize="sm" fontWeight="600" _hover={{ color: 'white', textDecoration: 'none' }} transition="color 0.15s" flexShrink={0}>
              View all projects <Icon as={FaArrowRight} boxSize={3} />
            </ChakraLink>
          </MotionFlex>
          <MotionSimpleGrid
            columns={{ base: 1, sm: 2, lg: 4 }}
            spacing={4}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            {[
              { name: 'AFSF Monitoring & Evaluation Platform', category: 'M&E / Data', accent: '#2563eb' },
              { name: 'IDTM Rwanda', category: 'Marketplace / Travel', accent: '#059669' },
              { name: 'AFSF Community of Practice', category: 'Community Platform', accent: '#16a34a' },
              { name: 'AFSF Forum 2026 Registration', category: 'Event Platform', accent: '#7C3AED' },
              { name: 'Food Safety Certification', category: 'Certification', accent: '#D97706' },
              { name: 'HavenBridge Development', category: 'Property Dev', accent: '#b45309' },
              { name: 'AFS DealRoom', category: 'FinTech / AI', accent: '#0D9488' },
              { name: 'Swift Trading Services', category: 'Corporate', accent: '#DC2626' },
              { name: 'Zana', category: 'Task Marketplace', accent: '#EA580C' },
            ].map((p) => (
              <MotionBox
                key={p.name}
                variants={fadeUp}
                as={Link}
                href="/projects"
                p={5}
                rounded="xl"
                bg="rgba(255,255,255,0.04)"
                border="1px solid rgba(255,255,255,0.07)"
                transition="all 0.2s"
                _hover={{ bg: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.12)', transform: 'translateY(-2px)' }}
                display="block"
              >
                <Text fontSize="xs" fontWeight="700" color={p.accent} mb={2} textTransform="uppercase" letterSpacing="wide">{p.category}</Text>
                <Text fontSize="sm" fontWeight="600" color="gray.300" lineHeight="1.5">{p.name}</Text>
              </MotionBox>
            ))}
          </MotionSimpleGrid>
        </Container>
      </Box>

      {/* ── CTA STRIP ────────────────────────────────────────────── */}
      <Box py={24} bg="#F8F7F4">
        <Container maxW="container.xl">
          <MotionBox
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 } as any}
          >
            <Box
              bg="brand.navy"
              rounded="3xl"
              p={{ base: 10, md: 16 }}
              position="relative"
              overflow="hidden"
              textAlign="center"
            >
              <Box
                position="absolute" inset={0}
                bgImage="radial-gradient(ellipse 60% 70% at 50% 0%, rgba(71,117,52,0.3) 0%, transparent 65%)"
                pointerEvents="none"
                rounded="3xl"
              />
              <Box
                position="absolute" inset={0}
                bgImage="linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)"
                bgSize="40px 40px"
                pointerEvents="none"
                rounded="3xl"
              />
              <VStack spacing={6} position="relative">
                <Badge
                  px={4} py={1.5} rounded="full"
                  bg="whiteAlpha.100" color="gray.300"
                  fontSize="xs" fontWeight="600" letterSpacing="wide"
                  textTransform="uppercase" backdropFilter="blur(8px)"
                  border="1px solid rgba(255,255,255,0.08)"
                >
                  Open to Engagements
                </Badge>
                <Heading
                  as="h2"
                  fontSize={{ base: "3xl", md: "48px" }}
                  fontWeight="800"
                  color="white"
                  letterSpacing="-0.03em"
                  lineHeight="1.1"
                  maxW="600px"
                >
                  Ready to work{" "}
                  <Box as="span" color="brand.primaryTint" fontStyle="italic">
                    together?
                  </Box>
                </Heading>
                <Text fontSize="md" color="gray.400" maxW="440px" lineHeight="1.8">
                  Open to consultancy engagements, partnerships, and advisory
                  roles with development organisations across Africa.
                </Text>
                <HStack spacing={4} flexWrap="wrap" justify="center" pt={2}>
                  <Button
                    as={Link}
                    href="/contact"
                    size="lg"
                    bgGradient="linear(135deg, brand.primary, brand.primaryLight)"
                    color="white"
                    fontWeight="700"
                    px={8}
                    h="52px"
                    fontSize="sm"
                    _hover={{
                      bgGradient: "linear(135deg, brand.primaryDark, brand.primary)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 12px 32px rgba(71,117,52,0.5)",
                    }}
                    transition="all 0.2s"
                    rightIcon={<FaArrowRight size={12} />}
                  >
                    Start a Conversation
                  </Button>
                  <Button
                    as={Link}
                    href="/work"
                    size="lg"
                    variant="outline"
                    borderColor="whiteAlpha.200"
                    color="gray.300"
                    px={8}
                    h="52px"
                    fontSize="sm"
                    _hover={{
                      borderColor: "whiteAlpha.400",
                      color: "white",
                      bg: "whiteAlpha.100",
                    }}
                    transition="all 0.2s"
                  >
                    View My Work
                  </Button>
                </HStack>
              </VStack>
            </Box>
          </MotionBox>
        </Container>
      </Box>

    </Box>
  );
}
