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
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowRight, FaCheck, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { PageHero, SECTION_PY, cardStyle } from "@/components/ui";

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
    bg: "white",
    borderColor: "gray.300",
    _hover: { borderColor: "gray.400" },
    _focus: { borderColor: "brand.primary", boxShadow: "0 0 0 1px #047857" },
    color: "gray.900",
    fontSize: "md",
    h: "50px",
    rounded: "xl",
  };
  const labelStyles = { fontSize: "sm", fontWeight: "600", color: "gray.700", mb: 2 };

  return (
    <Box>
      <PageHero
        eyebrow="Let's Talk"
        title="Get In"
        highlight="Touch"
        lead="Whether you're looking for a technology partner or want to discuss agricultural data systems — I'd love to connect."
      />

      <Box py={SECTION_PY} bg="#F5F7F6">
        <Container maxW="container.xl">
          <Grid templateColumns={{ base: "1fr", lg: "1fr 380px" }} gap={{ base: 10, lg: 12 }} alignItems="start">
            {/* Form */}
            <GridItem>
              <Box {...cardStyle} p={{ base: 7, md: 10 }} _hover={undefined}>
                <Heading as="h2" fontSize="2xl" fontWeight="800" color="gray.900" letterSpacing="-0.02em">
                  Send a Message
                </Heading>
                <Text mt={2} fontSize="md" color="gray.500">
                  Fill in the form and I&apos;ll get back to you within 48 hours.
                </Text>

                <Box as="form" onSubmit={handleSubmit} mt={8}>
                  <VStack spacing={5} align="stretch">
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
                      <FormControl isRequired>
                        <FormLabel {...labelStyles}>Full Name</FormLabel>
                        <Input name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" {...inputStyles} />
                      </FormControl>
                      <FormControl>
                        <FormLabel {...labelStyles}>Organisation</FormLabel>
                        <Input name="organisation" value={formData.organisation} onChange={handleChange} placeholder="Organisation or company" {...inputStyles} />
                      </FormControl>
                    </SimpleGrid>
                    <FormControl isRequired>
                      <FormLabel {...labelStyles}>Email Address</FormLabel>
                      <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your.email@organisation.org" {...inputStyles} />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel {...labelStyles}>Enquiry Type</FormLabel>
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
                        {...inputStyles} h="auto" minH="160px" py={4} resize="vertical"
                      />
                    </FormControl>
                    <Button
                      type="submit" isLoading={isSubmitting} loadingText="Sending…"
                      mt={2} h="54px" rounded="full" bg="brand.primary" color="white" fontSize="md" fontWeight="600"
                      rightIcon={<FaArrowRight size={12} />}
                      _hover={{ bg: "brand.primaryLight" }}
                    >
                      Send Message
                    </Button>
                  </VStack>
                </Box>
              </Box>
            </GridItem>

            {/* Sidebar */}
            <GridItem>
              <VStack spacing={6} align="stretch">
                <Box {...cardStyle} _hover={undefined}>
                  <Text fontSize="xs" fontWeight="700" color="gray.400" letterSpacing="widest" textTransform="uppercase">Connect</Text>
                  <VStack align="stretch" spacing={1} mt={4}>
                    {socialLinks.map((s) => (
                      <Flex
                        key={s.label} as="a" href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                        align="center" gap={4} p={3} mx={-3} rounded="xl"
                        _hover={{ bg: "gray.50" }} transition="background 0.15s" role="group"
                      >
                        <Flex w={10} h={10} rounded="full" bg="#ECFDF5" align="center" justify="center" flexShrink={0}>
                          <Icon as={s.icon} boxSize={4} color="brand.primary" />
                        </Flex>
                        <Box flex={1} minW={0}>
                          <Text fontSize="sm" fontWeight="600" color="gray.900">{s.label}</Text>
                          <Text fontSize="sm" color="gray.500" noOfLines={1}>{s.value}</Text>
                        </Box>
                        <Icon as={FaArrowRight} boxSize={3} color="gray.300" _groupHover={{ color: "brand.primary" }} />
                      </Flex>
                    ))}
                  </VStack>
                </Box>

                <Box {...cardStyle} _hover={undefined}>
                  <Text fontSize="xs" fontWeight="700" color="gray.400" letterSpacing="widest" textTransform="uppercase">Availability</Text>
                  <VStack align="stretch" spacing={4} mt={5}>
                    <Flex gap={3} align="center">
                      <Box w={2.5} h={2.5} rounded="full" bg="brand.status" mx={0.5} />
                      <Text fontSize="sm" color="gray.800"><b>Available</b> for consultancy &amp; advisory roles</Text>
                    </Flex>
                    <Flex gap={3} align="center">
                      <Icon as={FaMapMarkerAlt} boxSize={3.5} color="gray.400" />
                      <Text fontSize="sm" color="gray.800">Kigali, Rwanda · open to remote &amp; travel</Text>
                    </Flex>
                    <Flex gap={3} align="center">
                      <Icon as={FaClock} boxSize={3.5} color="gray.400" />
                      <Text fontSize="sm" color="gray.800">Responds within 48h · EAT (UTC+3)</Text>
                    </Flex>
                  </VStack>
                  <Text mt={7} pt={6} borderTop="1px solid" borderColor="brand.border" fontSize="xs" fontWeight="700" color="gray.400" letterSpacing="widest" textTransform="uppercase">
                    Open To
                  </Text>
                  <VStack align="stretch" spacing={3} mt={4}>
                    {openTo.map((item) => (
                      <Flex key={item} gap={3} align="flex-start">
                        <Icon as={FaCheck} boxSize={3} color="brand.primary" mt={1} flexShrink={0} />
                        <Text fontSize="sm" color="gray.700" lineHeight="1.6">{item}</Text>
                      </Flex>
                    ))}
                  </VStack>
                </Box>
              </VStack>
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
