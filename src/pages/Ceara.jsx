import { Box, Container, Heading, Text, Image, Flex, VStack, UnorderedList, ListItem } from '@chakra-ui/react';
import Header from '../components/Header'; 

export default function Ceara() {
  return (
    <>
      <Header />

      <Box as="main" bg="gray.50" pb={10}>
        
        {/* Banner do Estado */}
        <Box bg="green.600" color="white" py={10} textAlign="center">
          <Heading size="2xl">CEARÁ</Heading>
          <Text mt={2} fontSize="lg" opacity={0.9}>Minhas Raízes, Família e História</Text>
        </Box>

        <Container maxW="container.xl" mt={10}>
          
          {/* Introdução */}
          <Box bg="white" p={8} borderRadius="lg" shadow="md" mb={10}>
            <Text fontSize="lg" lineHeight="tall" color="gray.700" textAlign="justify">
              Em dezembro de 1984, quase dois anos depois de vir para São Paulo, viajei para o Ceará, um lugar que eu havia deixado em janeiro de 1983. O objetivo da viagem era rever meus pais, irmãos e amigos. A sensação de estar de volta às minhas raízes, cercado por pessoas queridas, foi indescritível.
            </Text>
          </Box>

          {/* Linha do Tempo (Timeline) */}
          <VStack spacing={12}>

            {/* 1984 */}
            <SectionBox 
              year="1984"
              title="O Primeiro Retorno"
              text="Cada reencontro trouxe uma grande felicidade. Senti muito na despedida, fiquei mais emocionado ao voltar para São Paulo do que da primeira vez que vim. No entanto, ao retornar para São Paulo, fui tomado por um profundo sentimento de saudade. A cidade grande não conseguia preencher o vazio deixado pela distância daqueles que amo."
              images={['/images/ceara/sitio-s-francisco2.jpg', '/images/ceara/ceara-1-1984.jpg']}
            />

            {/* 1987 */}
            <SectionBox 
              year="1987"
              title="Novos Capítulos"
              text="Recordo-me com carinho dos momentos felizes. Àquela altura, a casa já não era a mesma; quatro das minhas irmãs tinham seguido seus próprios caminhos. Eu, com apenas 22 anos, iniciava um novo capítulo ao lado de uma garota que viria a ser a mãe dos meus filhos. Lembro-me vividamente da alegria de minha mãe ao saber que eu estava com alguém."
              images={['/images/ceara/ceara-1987.jpg']}
            />

            {/* 1994 */}
            <SectionBox 
              year="1994"
              title="Saudade e Despedida"
              text="Fiquei sete anos sem retornar. Quase doze anos depois de minha partida inicial, senti um choque ao voltar. A gratificação de rever meu pai compensou todos os obstáculos. Infelizmente, ele faleceu um ano depois, com apenas 66 anos. Se não tivesse ido naquela ocasião, teria ficado muito mais tempo sem vê-lo. A visita me deu a chance de vê-lo uma última vez."
              images={['/images/ceara/ceara-1-1994.jpg']}
            />

            {/* 2003 */}
            <SectionBox 
              year="2003"
              title="Várzea dos Espinhos com Rodrigo"
              text="Após nove anos, retornei e encontrei minha mãe muito diferente, mas feliz. Foi uma experiência agradável, especialmente por ter ido com meu filho Rodrigo. Ele se divertiu imensamente, montando nos animais e brincando com os primos. Estávamos no mês de julho, uma época fria na região."
              images={['/images/ceara/ceara-1-2003.jpg']}
            />

            {/* 2008 */}
            <SectionBox 
              year="2008"
              title="Reencontro com a Mãe"
              text="Rever minha mãe era uma necessidade. Ela continuava com a mesma força de espírito que sempre admirei. A familiaridade do lugar e das pessoas me trazia uma sensação reconfortante de estabilidade."
              images={['/images/ceara/croata-1-2008.JPG', '/images/ceara/madrinha-luiza.JPG']}
            />

            {/* 2010 */}
            <SectionBox 
              year="2010"
              title="Canindé"
              text="Visita a Canindé, cidade conhecida pelo Santuário de São Francisco das Chagas, um importante centro de peregrinação no Brasil que atrai milhares de fiéis todos os anos."
              images={['/images/ceara/caninde2010.JPG']}
            />

            {/* 2012 */}
            <SectionBox 
              year="2012"
              title="Família"
              text="Eu e Miriam, minha sobrinha e meia-irmã querida. Nossa ligação é especial e cheia de carinho."
              images={['/images/ceara/croata-1-2012.JPG']}
            />

            {/* 2015 */}
            <SectionBox 
              year="2015"
              title="60 Anos da Letícia"
              text="Neste dia tão significativo, reunimos para celebrar não apenas os 60 anos dela, mas também a pessoa maravilhosa que ela é. O aniversário da Letícia, nossa irmã mais velha, representou uma celebração de nossa união. É sempre uma grande satisfação quando estamos juntos."
              images={['/images/ceara/croara-2-2015.jpg']}
            />

            {/* 2017 */}
            <SectionBox 
              year="2017"
              title="Serra de Ibiapaba e Ubajara"
              text="Partimos para uma trilha desafiadora de 7 horas na majestosa Serra de Ibiapaba, no Parque Nacional de Ubajara. A descida foi íngreme até a gruta, um verdadeiro tesouro escondido. As formações rochosas eram impressionantes."
              images={['/images/ceara/ubajara2017.jpg']}
            />

            {/* 2022 */}
            <SectionBox 
              year="2022"
              title="Visita à Casa da Mirinha"
              text="Momentos em família. Da esquerda para a direita na foto: Letícia, eu, Miriam, Maxuel com a filha Larissa e Teresa."
              images={['/images/ceara/croata-1-2022.jpg']}
            />

            {/* 2024 - Barra do Sotero (Conteúdo Rico) */}
            <SectionBox 
              year="2024"
              title="Cachoeira da Barra do Sotero"
              images={['/images/ceara/croata-1-2024.jpg', '/images/ceara/barra-sotero.jpg']}
            >
               {/* Aqui passamos conteúdo HTML/JSX customizado por causa da lista de atrações */}
               <Text mb={4} textAlign="justify">
                  Fomos recebidos pela visão maravilhosa da cachoeira, com suas águas cristalinas caindo em cascata sobre as rochas. A Barra do Sotero está situada na região norte do estado, próxima ao Rio Sotero. A comunidade é acolhedora e tem um forte senso de identidade cultural.
               </Text>
               <Box bg="green.50" p={4} borderRadius="md" borderLeft="4px solid" borderColor="green.400">
                  <Heading size="sm" mb={3} color="green.700">Principais Atrações:</Heading>
                  <UnorderedList spacing={2} color="gray.700">
                    <ListItem><strong>Formações Rochosas:</strong> Esculpidas pelo vento e chuva, lembram figuras de animais.</ListItem>
                    <ListItem><strong>Trilhas e Passeios:</strong> Permitem explorar a natureza local.</ListItem>
                    <ListItem><strong>Festas e Eventos:</strong> Celebrações tradicionais da cultura sertaneja.</ListItem>
                  </UnorderedList>
               </Box>
            </SectionBox>

          </VStack>

        </Container>
      </Box>

      {/* Footer */}
      <Box bg="gray.800" color="gray.400" py={6} textAlign="center">
        <Text fontSize="sm">© 2025 - Viagens de José Soares</Text>
      </Box>
    </>
  );
}

// --- Componente SectionBox Melhorado ---
// Agora ele aceita "children" se você quiser passar HTML complexo (como listas),
// ou "text" se for só um parágrafo simples.
const SectionBox = ({ year, title, text, images, children }) => (
  <Box bg="white" p={{ base: 4, md: 8 }} borderRadius="lg" shadow="md" w="100%" position="relative" overflow="hidden">
    
    {/* Etiqueta do Ano (Opcional, dá um charme na timeline) */}
    {year && (
        <Box 
            position="absolute" 
            top={0} 
            right={0} 
            bg="green.500" 
            color="white" 
            px={4} 
            py={1} 
            borderBottomLeftRadius="lg"
            fontWeight="bold"
        >
            {year}
        </Box>
    )}

    <Box textAlign="center" px={{ md: 10 }} mb={6} mt={year ? 2 : 0}>
      <Heading size="lg" mb={2} color="gray.800">{title}</Heading>
    </Box>

    {/* Imagens */}
    <Flex gap={4} mb={6} direction={{ base: 'column', md: 'row' }} justify="center" wrap="wrap">
      {images && images.map((imgSrc, index) => (
        <Image 
          key={index}
          src={imgSrc} 
          alt={`Foto de ${title}`}
          borderRadius="md"
          objectFit="cover"
          maxH="350px"
          // Se tiver só 1 imagem, ela pode ser maior. Se tiver 2, dividem espaço.
          w={{ base: '100%', md: images.length > 1 ? '45%' : '80%' }} 
          shadow="sm"
          transition="0.3s"
          _hover={{ transform: 'scale(1.02)' }}
        />
      ))}
    </Flex>

    {/* Texto ou Conteúdo Customizado */}
    <Box color="gray.600" lineHeight="tall" textAlign="justify">
        {text && <Text>{text}</Text>}
        {children}
    </Box>
  </Box>
);