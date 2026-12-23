"use client";

import { useState } from "react";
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
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  Button,
  useToast,
} from "@chakra-ui/react";
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowRight, FaCheck } from "react-icons/fa";
import { Eyebrow } from "@/components/ui";

interface FormData {
  name: string;
  organisation: string;
  email: string;
  subject: string;
  message: string;
}

const socialLinks = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Joshua Alana",
    href: "https://www.linkedin.com/in/joshua-a-5760b3196/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Joshua-Coded",
    href: "https://github.com/Joshua-Coded",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "opportunityjobs290@gmail.com",
    href: "mailto:opportunityjobs290@gmail.com",
  },
];

const openTo = [
  "Technology consultancy for development programs",
  "Data systems design and implementation",
  "M&E framework development",
  "Agricultural ICT advisory roles",
  "Research partnerships and collaborations",
  "Training and capacity-building engagements",
];

export default function Contact() {
  const toast = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    organisation: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast({
          title: "Message sent!",
          description: "I'll respond within 48 hours.",
          status: "success",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
        setFormData({ name: "", organisation: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed");
      }
    } catch {
      toast({
        title: "Failed to send",
        description: "Please email me directly at opportunityjobs290@gmail.com",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles = {
    bg: "transparent",
    border: "none",
    borderBottom: "1px solid",
    borderColor: "brand.ink",
    rounded: "none",
    px: 0,
    h: "52px",
    fontSize: "lg",
    color: "brand.ink",
    _placeholder: { color: "gray.400" },
    _hover: { borderColor: "brand.primary" },
    _focus: { borderColor: "brand.primary", boxShadow: "0 1px 0 0 #047857" },
  };
  const labelStyles = { fontSize: "xs", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" as const, color: "gray.500", mb: 0 };

  return (
    <Box bg="brand.paper" pt={16}>
      <Grid templateColumns={{ base: "1fr", lg: "5fr 7fr" }} minH={{ lg: "calc(100vh - 64px)" }}>
        {/* Left: dark panel */}
        <GridItem bg="brand.forest" color="brand.paper" position="relative" overflow="hidden">
          <Box position="absolute" left="-140px" bottom="-140px" w="420px" h="420px" rounded="full" border="1px solid" borderColor="whiteAlpha.200" />
          <Box position="absolute" left="-60px" bottom="-60px" w="260px" h="260px" rounded="full" border="1px solid" borderColor="whiteAlpha.100" />
          <Box position="relative" px={{ base: 6, md: 12, xl: 16 }} py={{ base: 16, md: 20 }} maxW="620px" ml="auto">
            <Eyebrow index="05" label="Contact" dark />
            <Heading as="h1" mt={8} fontSize={{ base: "64px", md: "104px" }} fontWeight="700" letterSpacing="-0.055em" lineHeight="0.9">
              Let&apos;s <Box as="span" fontStyle="italic" fontWeight="500" color="brand.accent">talk.</Box>
            </Heading>
            <Text mt={8} fontSize="lg" color="whiteAlpha.800" lineHeight="1.7" maxW="440px">
              Whether you&apos;re looking for a technology partner or want to discuss agricultural data systems —
              I&apos;d love to connect.
            </Text>

            <Text as="a" href="mailto:opportunityjobs290@gmail.com" display="inline-block" mt={10}
              fontFamily="heading" fontSize={{ base: "xl", md: "2xl" }} color="brand.paper"
              borderBottom="2px solid" borderColor="brand.accent" pb={1} _hover={{ color: "brand.accent" }}>
              opportunityjobs290@gmail.com
            </Text>

            <Flex gap={2} mt={8}>
              {socialLinks.map((s) => (
                <Flex key={s.label} as="a" href={s.href} aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  w="44px" h="44px" rounded="full" border="1px solid" borderColor="whiteAlpha.400" align="center" justify="center"
                  color="brand.paper" _hover={{ bg: "brand.accent", color: "brand.ink", borderColor: "brand.accent" }} transition="all 0.2s">
                  <Icon as={s.icon} boxSize={4} />
                </Flex>
              ))}
            </Flex>

            <SimpleGrid columns={2} spacing={6} mt={14} pt={8} borderTop="1px solid" borderColor="whiteAlpha.300">
              <Box>
                <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="whiteAlpha.500">Based in</Text>
                <Text mt={2} fontSize="md">Kigali, Rwanda</Text>
                <Text fontSize="sm" color="whiteAlpha.600">Open to remote &amp; travel</Text>
              </Box>
              <Box>
                <Text fontSize="xs" fontWeight="700" letterSpacing="0.18em" textTransform="uppercase" color="whiteAlpha.500">Response</Text>
                <Text mt={2} fontSize="md">Within 48 hours</Text>
                <Text fontSize="sm" color="whiteAlpha.600">EAT (UTC+3)</Text>
              </Box>
            </SimpleGrid>
          </Box>
        </GridItem>

        {/* Right: form */}
        <GridItem>
          <Container maxW="760px" px={{ base: 6, md: 12, xl: 16 }} py={{ base: 16, md: 20 }} mx={0}>
            <Heading as="h2" fontSize={{ base: "3xl", md: "44px" }} fontWeight="700" letterSpacing="-0.04em" color="brand.ink">
              Send a <Box as="span" fontStyle="italic" fontWeight="500" color="brand.primary">message.</Box>
            </Heading>
            <Text mt={3} fontSize="md" color="gray.600">Fill in the form and I&apos;ll get back to you within 48 hours.</Text>

            <Box as="form" onSubmit={handleSubmit} mt={12}>
              <VStack spacing={9} align="stretch">
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={9}>
                  <FormControl isRequired>
                    <FormLabel {...labelStyles}>Full name</FormLabel>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" {...inputStyles} />
                  </FormControl>
                  <FormControl>
                    <FormLabel {...labelStyles}>Organisation</FormLabel>
                    <Input name="organisation" value={formData.organisation} onChange={handleChange} placeholder="Organisation or company" {...inputStyles} />
                  </FormControl>
                </SimpleGrid>
                <FormControl isRequired>
                  <FormLabel {...labelStyles}>Email address</FormLabel>
                  <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your.email@organisation.org" {...inputStyles} />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel {...labelStyles}>Enquiry type</FormLabel>
                  <Select name="subject" value={formData.subject} onChange={handleChange} placeholder="Select enquiry type" {...inputStyles}>
                    <option value="Consultancy / Project">Consultancy / Project</option>
                    <option value="M&E System Design">M&amp;E System Design</option>
                    <option value="Data Systems & Analytics">Data Systems &amp; Analytics</option>
                    <option value="Tech Product Development">Tech Product Development</option>
                    <option value="Partnership / Collaboration">Partnership / Collaboration</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </Select>
                </FormControl>
                <FormControl isRequired>
                  <FormLabel {...labelStyles}>Message</FormLabel>
                  <Textarea
                    name="message" value={formData.message} onChange={handleChange}
                    placeholder="Describe your project, program context, or enquiry…"
                    {...inputStyles} h="auto" minH="140px" py={3} resize="vertical"
                  />
                </FormControl>
                <Flex justify="space-between" align="center" gap={6} wrap="wrap" pt={2}>
                  <VStack align="flex-start" spacing={2}>
                    {openTo.slice(0, 3).map((o) => (
                      <Flex key={o} gap={2} align="center">
                        <Icon as={FaCheck} boxSize="10px" color="brand.primary" />
                        <Text fontSize="sm" color="gray.600">{o}</Text>
                      </Flex>
                    ))}
                  </VStack>
                  <Button
                    type="submit" isLoading={isSubmitting} loadingText="Sending…"
                    h="60px" px={10} rounded="full" bg="brand.ink" color="brand.paper" fontSize="md" fontWeight="600"
                    rightIcon={<FaArrowRight size={12} />}
                    _hover={{ bg: "brand.accent", color: "brand.ink" }} transition="all 0.2s"
                  >
                    Send message
                  </Button>
                </Flex>
              </VStack>
            </Box>
          </Container>
        </GridItem>
      </Grid>
    </Box>
  );
}
