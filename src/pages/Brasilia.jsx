import { Box, Container, Heading, Text, Image, Flex, VStack } from '@chakra-ui/react';
import Header from '../components/Header'; // Certifique-se que o caminho para o seu Header está certo
import { useState, useEffect } from 'react';

export default function Brasilia() {
  return (
    <>
      {/* 1. O Header Fixo que criamos anteriormente */}
      <Header />

      {/* 2. Conteúdo Principal (Main) */}
      <Box as="main" bg="gray.50" pb={10}>

        {/* Título da Página */}
        <Box bg="blue.600" color="white" py={10} textAlign="center">
          <Heading size="2xl">BRASÍLIA</Heading>
          <Text mt={2} fontSize="lg" opacity={0.9}>Arquitetura, História e Natureza</Text>
        </Box>

        <Container maxW="container.xl" mt={10}>

          {/* Seção de Introdução (Texto Pessoal) */}
          <Box bg="white" p={8} borderRadius="lg" shadow="md" mb={10}>
            <Text fontSize="lg" lineHeight="tall" color="gray.700" textAlign="justify">
              Na década de 60 meu pai viajou três vezes para trabalhar na construção de Brasília, adorava ouvir as conversas e história que ele contava. Por conta disso sempre tive curiosidade de conhecer Brasília, ouvia os relatos sobre as viagens que faziam de pau-de-arará, cada viagem chegava a durar por volta de 15 dias por estradas carroçais, na época poucas estradas eram asfaltadas.
            </Text>
            <Text fontSize="lg" lineHeight="tall" color="gray.700" mt={4} textAlign="justify">
              Em 26 de dezembro de 2022, viajamos para lá eu e a Teresa onde ficamos até véspera de ano novo, a cidade estava bastante movimentado com os preparativos para a posse do presidente Lula dia 1 de janeiro de 2023, muitos dos departamentos públicos estavam com os acessos interditados. Mesmo assim adoramos a Cidade, muito linda cheia de atrativos nada comparado com o que eu imaginava, visitamos vários pontos legais como: Lago Paranoá, Museu, a Catedral Metropolitana, Torre de TV, Parque da Cidade, Parque Nacional, entre outros. Tanto que pretendemos voltar.
            </Text>
            <Text fontSize="lg" lineHeight="tall" color="gray.700" mt={4} textAlign="justify">
              Viajamos de São Paulo a Brasília em um SUV bastante confortável, a estrada estava muito boa, apesar da chuva forte e persistente que nos seguiu até lá foi bem tranquilo, uma distância de cerca de 1.100 km, com duração por volta de 11 horas e meia. Imaginar uma viagem de cerca de 2.500 km, num Pau-de-arará em estradas sem pavimentação por 15 dias, é quase inacreditável.
            </Text>
          </Box>

          {/* Grid de Atrações (Substituindo a div .flex-container) */}
          <VStack spacing={12}>

            {/* Item 1: Torre de TV */}
            <SectionBox
              title="Brasília vista da Torre de TV"
              text="No centro, o Eixo Monumental corta a cidade em um traço longo e reto, ladeado por importantes edifícios como a Catedral Metropolitana e o Palácio da Alvorada. A arquitetura de Oscar Niemeyer e o planejamento de Lúcio Costa são claramente visíveis. Os lagos artificiais, como o Lago Paranoá, e os extensos parques verdes acrescentam um toque natural ao ambiente urbano. De cima, Brasília revela-se como uma cidade cuidadosamente projetada para equilibrar a funcionalidade com a estética."
              images={[
                '/images/brasilia/eixo-mon-frente.jpg',
                '/images/brasilia/br-noit.jpg'
              ]}
            />

            {/* Item 2: Catedral Metropolitana */}
            <SectionBox
              title="Catedral Metropolitana"
              text="A estrutura futurística, com seus 16 pilares curvos que se erguem em direção ao céu, dá a sensação de que a catedral está prestes a decolar. Esse design inovador, combinado com os vitrais coloridos, cria uma experiência visual deslumbrante tanto do lado de fora quanto do lado de dentro."
              images={[
                '/images/brasilia/bra.jpg',
                '/images/brasilia/catd.jpg'
              ]}
              carousel
            />

            {/* Item 3: Parque Nacional */}
            <SectionBox
              title="Parque Nacional"
              text="O Parque Nacional de Brasília, também conhecido como Água Mineral, é um destino fascinante para turistas que buscam a beleza natural e um refúgio tranquilo. Criado em 1961, abrange cerca de 42.000 hectares. É possível avistar macacos, tamanduás e uma variedade de aves. As piscinas naturais são o grande destaque, com água cristalina e refrescante."
              images={[
                '/images/brasilia/bra2.jpg'
              ]}
            />

            {/* Item 4: Parque da Cidade */}
            <SectionBox
              title="Parque da Cidade"
              subtitle="Teresa passeando de bike no Parque da Cidade."
              text="O Parque da Cidade Sarah Kubitschek é um dos maiores parques urbanos do mundo, com 420 hectares. Perfeito para caminhadas, piqueniques e relaxar. A infraestrutura é excelente, com pistas de caminhada, ciclismo e quadras esportivas. Apesar de estar no coração da cidade, oferece um refúgio tranquilo longe do agito urbano."
              images={[
                '/images/brasilia/pq-da-cidade.jpg'
              ]}
            />

          </VStack>

        </Container>
      </Box>

      {/* Footer Simples */}
      <Box bg="gray.800" color="gray.400" py={6} textAlign="center">
        <Text fontSize="sm">© 2025 - Viagens de José Soares</Text>
      </Box>
    </>
  );
}

// --- Componente Auxiliar para os Blocos de Conteúdo ---
// Isso evita repetir código HTML várias vezes..
const SectionBox = ({ title, subtitle, text, images, carousel }) => (
  <Box bg="white" p={{ base: 4, md: 8 }} borderRadius="lg" shadow="md" w="100%">
    {/* Imagens */}
    <Flex gap={4} mb={6} direction={{ base: 'column', md: 'row' }} justify="center">
      {carousel ? (
        <AutoCarousel images={images} title={title} />
      ) : (
        <Flex gap={4} mb={6} direction={{ base: 'column', md: 'row' }} justify="center">
          {images.map((imgSrc, index) => (
            <Image
              key={index}
              src={imgSrc}
              alt={`Foto de ${title}`}
              borderRadius="md"
              objectFit="cover"
              maxH="300px"
              w={{ base: '100%', md: images.length > 1 ? '50%' : '100%' }}
            />
          ))}
        </Flex>
      )}
    </Flex>



    {/* Textos */}
    <Box textAlign="center" px={{ md: 10 }}>
      {subtitle && (
        <Text fontSize="md" color="blue.500" fontWeight="bold" mb={1}>
          {subtitle}
        </Text>
      )}
      <Heading size="lg" mb={4} color="gray.800">{title}</Heading>
      <Text fontSize="md" color="gray.600" lineHeight="tall" textAlign="justify">
        {text}
      </Text>
    </Box>
  </Box>
);

const AutoCarousel = ({ images, title }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Box overflow="hidden" borderRadius="lg" mb={6}>
      <Flex
        transform={`translateX(-${index * 100}%)`}
        transition="transform 0.6s ease-in-out"
        w={`${images.length * 100}%`}
      >
        {images.map((imgSrc, i) => (
          <Box key={i} w="100%" flex="0 0 100%">
            <Image
              src={imgSrc}
              alt={`Foto de ${title}`}
              objectFit="contain"
              maxH="300px"
              w="100%"
              bg="gray.100"
            />
          </Box>
        ))}
      </Flex>
    </Box>
  );
};