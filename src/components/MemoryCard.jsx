import { Box, Text, Flex, Image, Heading, VStack } from '@chakra-ui/react';

export default function MemoryCard({ imageSrc, title, reverse, bgColor = "white", children }) {
  return (
    <Flex
      as="section"
      w="100%"
      // No celular: Coluna (Imagem em cima, texto em baixo)
      // No PC: Linha (Lado a lado). Se reverse=true, inverte a ordem.
      direction={{ base: 'column', md: reverse ? 'row-reverse' : 'row' }}
      minH={{ base: 'auto', md: '500px' }} // Altura mínima para ficar imponente no PC
    >
      
      {/* --- LADO DA IMAGEM (50%) --- */}
      <Box 
        flex="1" 
        h={{ base: '300px', md: 'auto' }} // Altura fixa no celular, automática no PC
        position="relative"
        overflow="hidden" // Para o efeito de zoom não vazar
      >
        <Image 
          src={imageSrc} 
          alt={title}
          objectFit="cover" // Garante que a imagem preencha todo o espaço sem deformar
          w="100%"
          h="100%"
          transition="transform 0.8s ease" // Animação bem lenta e suave
          _hover={{ transform: 'scale(1.05)' }} // Zoom sutil ao passar o mouse
        />
      </Box>

      {/* --- LADO DO TEXTO (50%) --- */}
      <Flex 
        flex="1" 
        bg={bgColor} 
        align="center" 
        justify="center" 
        p={{ base: 8, md: 16 }} // Bastante espaçamento interno para ficar elegante
      >
        <VStack align="flex-start" spacing={6} maxW="500px">
          {title && (
            <Heading 
              as="h2" 
              size="xl" 
              color="gray.800" 
              fontWeight="bold"
              letterSpacing="tight" // Letras um pouco mais juntas (estilo moderno)
            >
              {title}
            </Heading>
          )}
          
          <Text
            fontSize={{ base: 'md', md: 'lg' }} // Fonte num tamanho bom
            color="gray.600" // Cinza escuro para não cansar a vista (melhor que preto puro)
            lineHeight="tall" // Espaçamento entre linhas maior (segredo da tipografia moderna)
            textAlign="justify"
            // Removemos qualquer itálico aqui
          >
            {children}
          </Text>
        </VStack>
      </Flex>

    </Flex>
  );
}