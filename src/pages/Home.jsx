import {
  Box, Heading, Flex, Image, SimpleGrid, Text, Link,
  VStack, Icon,
} from '@chakra-ui/react';

import {
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaXTwitter,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa6';

export default function Home() {
  return (
    <Box>

      {/* HEADER */}
      <Box as="header" bg="gray.800" color="white" py={6} textAlign="center">
        <Heading>VIAGENS</Heading>

        <Flex justify="center" gap={4} mt={4}>

          <Link href="https://www.youtube.com/@josesoares7133" isExternal>
            <Icon
              as={FaYoutube}
              boxSize={7}
              color="red.500"
              _hover={{ color: 'red.300', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

          <Link href="https://www.instagram.com/jsm.so" isExternal>
            <Icon
              as={FaInstagram}
              boxSize={7}
              color="pink.400"
              _hover={{ color: 'pink.300', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

          <Link href="https://www.facebook.com/jose.soaresmoreira.3" isExternal>
            <Icon
              as={FaFacebook}
              boxSize={7}
              color="blue.500"
              _hover={{ color: 'blue.300', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

          <Link href="https://x.com/soaresmo" isExternal>
            <Icon
              as={FaXTwitter}
              boxSize={7}
              color="gray.300"
              _hover={{ color: 'white', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

          <Link href="https://www.linkedin.com/in/jos%C3%A9-soares-6061b8239" isExternal>
            <Icon
              as={FaLinkedin}
              boxSize={7}
              color="blue.400"
              _hover={{ color: 'blue.300', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

          <Link href="https://github.com/josesoaresm" isExternal>
            <Icon
              as={FaGithub}
              boxSize={7}
              color="gray.400"
              _hover={{ color: 'white', transform: 'scale(1.2)' }}
              transition="0.2s"
            />
          </Link>

        </Flex>
      </Box>

      {/* NAV */}
      <Flex as="nav" justify="center" gap={6} py={4} bg="gray.100">
        <Link href="/pessoal">
          <Image src="/images/redes/Meu perfio.png" boxSize="60px" />
        </Link>
        <Link href="/momentos">
          <Image src="/images/redes/momento.gif" boxSize="60px" />
        </Link>
      </Flex>

      {/* MAIN */}
      <Box as="main" maxW="1200px" mx="auto" px={4}>

        {/* GRID DE ESTADOS */}
        <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={6} my={10}>
          {[
            { nome: 'CEARÁ', img: 'ceara.jpg', link: '/ceara' },
            { nome: 'SÃO PAULO', img: 'São Paulo.jpg', link: '/sao-paulo' },
            { nome: 'PARANÁ', img: 'Paraná.jpg', link: '/parana' },
            { nome: 'RIO DE JANEIRO', img: 'Rio de Janeiro.jpg', link: '/rio-de-janeiro' },
            { nome: 'RIO G. DO NORTE', img: 'Rio Grande de Norte.jpg', link: '/rio-grande-norte' },
            { nome: 'MINAS GERAIS', img: 'Minas Gerais.jpg', link: '/minas-gerais' },
            { nome: 'BRASÍLIA', img: 'Distrito Federal.jpg', link: '/brasilia' },
            { nome: 'PARAÍBA', img: 'Paraiba.jpg', link: '/paraiba' },
            { nome: 'MATO GROSSO DO SUL', img: 'matogrosso-do-sul.jpg', link: '/mato-grosso-do-sul' },
            { nome: 'RIO GRANDE DO SUL', img: 'rio-grande-sul.jpg', link: '/rio-grande-do-sul' },
            { nome: 'SANTA CATARINA', img: 'sta.catarina.jpg', link: '/santa-catarina' },
          ].map((estado) => (
            <Box key={estado.nome} textAlign="center">
              <Link href={estado.link}>
                <Image
                  src={`/images/bandeiras/${estado.img}`}
                  borderRadius="md"
                  _hover={{ transform: 'scale(1.0)' }}
                  transition="0.3s"
                />
                <Text mt={2} fontWeight="bold">
                  {estado.nome}
                </Text>
              </Link>
            </Box>
          ))}
        </SimpleGrid>

        <Text textAlign="center" fontStyle="italic" my={6}>
          Ao clicar na bandeira você será redirecionado para as histórias de cada viagem
        </Text>

        {/* TEXTOS */}
        <VStack spacing={8} my={10}>
          <Text>
            Em julho de 2018, fiz uma viagem solo pela BR 101, avançando em direção
            à divisa entre São Paulo e Rio de Janeiro...
          </Text>

          <Text>
            Indo para Ubatuba, Rodovia Carvalho Pinto. Setembro, muitas queimadas,
            fumaça e tristeza ao ver a região encoberta.
          </Text>

          <Text>
            O Lago de Furnas em Capitólio, Minas Gerais, é conhecido como o “mar de Minas”,
            uma verdadeira joia natural.
          </Text>
        </VStack>
      </Box>

      {/* FOOTER */}
      <Box as="footer" textAlign="center" py={6} color="gray.500">
        2025
      </Box>
    </Box>
  );
}
