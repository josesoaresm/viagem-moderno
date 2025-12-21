import { useState, useEffect } from 'react'; // <--- Importação nova
import { Box, Heading, Flex, Link, Icon, Image, Tooltip, Text } from '@chakra-ui/react';
import {
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Header() {
  // 1. Criamos um estado para saber se o usuário rolou a página
  const [isScrolled, setIsScrolled] = useState(false);

  // 2. Efeito para monitorar o scroll
  useEffect(() => {
    const handleScroll = () => {
      // Se rolar mais de 50px, ativa o modo "compacto"
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Limpeza do evento quando o componente desmonta
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const estados = [
    { nome: 'Ceará', img: 'ceara.jpg', link: '/ceara' },
    { nome: 'São Paulo', img: 'São Paulo.jpg', link: '/sao-paulo' },
    { nome: 'Paraná', img: 'Paraná.jpg', link: '/parana' },
    { nome: 'Rio de Janeiro', img: 'Rio de Janeiro.jpg', link: '/rio-de-janeiro' },
    { nome: 'Rio G. do Norte', img: 'Rio Grande de Norte.jpg', link: '/rio-grande-norte' },
    { nome: 'Minas Gerais', img: 'Minas Gerais.jpg', link: '/minas-gerais' },
    { nome: 'Brasília', img: 'Distrito Federal.jpg', link: '/brasilia' },
    { nome: 'Paraíba', img: 'Paraiba.jpg', link: '/paraiba' },
    { nome: 'Mato Grosso do Sul', img: 'matogrosso-do-sul.jpg', link: '/mato-grosso-do-sul' },
    { nome: 'Rio Grande do Sul', img: 'rio-grande-sul.jpg', link: '/rio-grande-do-sul' },
    { nome: 'Santa Catarina', img: 'sta.catarina.jpg', link: '/santa-catarina' },
  ];

  return (
    <>
      {/* --- BLOCO 1: PARTE SUPERIOR (Sobe e some ao rolar) --- */}
      <Box as="header" bg="gray.800" color="white" pt={6} pb={4} textAlign="center" position="relative">
        
        {/* FOTOS DE PERFIL */}
        <Flex
          gap={4}
          justify="center"
          position={{ base: 'relative', md: 'absolute' }}
          top={{ md: 6 }}
          left={{ md: 6 }}
          mb={{ base: 4, md: 0 }}
        >
          <Tooltip label="Meu Perfil" hasArrow bg="blue.600">
            <Link href="/pessoal">
              <Image
                src="/images/redes/Meu perfio.png"
                boxSize="55px"
                borderRadius="full"
                border="2px solid white"
                _hover={{ transform: 'scale(1.1)', borderColor: 'blue.300' }}
                transition="0.2s"
                alt="Perfil"
              />
            </Link>
          </Tooltip>

          <Tooltip label="Momentos" hasArrow bg="blue.600">
            <Link href="/momentos">
              <Image
                src="/images/redes/momento.gif"
                boxSize="55px"
                borderRadius="full"
                border="2px solid white"
                _hover={{ transform: 'scale(1.1)', borderColor: 'blue.300' }}
                transition="0.2s"
                alt="Momentos"
              />
            </Link>
          </Tooltip>
        </Flex>

        {/* Título Principal */}
        <Heading size="xl" mb={2}>
          <Link 
            href="/" 
            _hover={{ textDecoration: 'none', opacity: 0.8 }}
            transition="0.2s"
          >
            VIAGENS
          </Link>
        </Heading>

        {/* Ícones Sociais */}
        <Flex justify="center" gap={5} wrap="wrap">
          <SocialIcon icon={FaYoutube} href="https://www.youtube.com/@josesoares7133" color="red.500" hoverColor="red.300" />
          <SocialIcon icon={FaInstagram} href="https://www.instagram.com/jsm.so" color="pink.400" hoverColor="pink.300" />
          <SocialIcon icon={FaFacebook} href="https://www.facebook.com/jose.soaresmoreira.3" color="blue.500" hoverColor="blue.300" />
          <SocialIcon icon={FaXTwitter} href="https://x.com/soaresmo" color="gray.300" hoverColor="white" />
          <SocialIcon icon={FaLinkedin} href="https://www.linkedin.com/in/jos%C3%A9-soares-6061b8239" color="blue.400" hoverColor="blue.300" />
          <SocialIcon icon={FaGithub} href="https://github.com/josesoaresm" color="gray.400" hoverColor="white" />
        </Flex>
      </Box>

      {/* --- BLOCO 2: BANDEIRAS (Fixo e Dinâmico) --- */}
      <Box 
        as="nav"
        borderTop="1px solid" 
        borderColor="gray.700"
        bg="gray.800"
        position="sticky"
        top="0"
        zIndex="999"
        boxShadow="md"
        textAlign="center"
        transition="all 0.3s ease-in-out" // Animação suave na caixa inteira
      >
        
        {/* O Texto some quando rolar para economizar espaço */}
        <Box 
          height={isScrolled ? '0px' : 'auto'} 
          opacity={isScrolled ? 0 : 1}
          overflow="hidden"
          transition="all 0.3s"
        >
          <Text fontSize="sm" color="gray.400" py={3} px={4}>
            Clique em uma bandeira e seja redirecionado para uma história de viagem.
          </Text>
        </Box>
        
        <Flex
          overflowX="auto"
          gap={4}
          px={4}
          // Se estiver rolado, padding pequeno (py={2}). Se não, grande (py={6})
          py={isScrolled ? 2 : 6} 
          css={{
            '&::-webkit-scrollbar': { display: 'none' },
            '-ms-overflow-style': 'none',
            'scrollbar-width': 'none',
          }}
          justify={{ base: 'flex-start', md: 'center' }}
          transition="all 0.3s ease-in-out" // Suaviza a troca de padding
        >
          {estados.map((estado) => (
            <Tooltip key={estado.nome} label={estado.nome} hasArrow bg="blue.600">
              <Link href={estado.link} flexShrink={0}>
                <Image
                  src={`/images/bandeiras/${estado.img}`}
                  alt={`Ir para ${estado.nome}`}
                  // Se estiver rolado: largura 40px, altura 28px
                  // Se normal: largura 70px, altura 50px
                  w={isScrolled ? "40px" : "70px"}
                  h={isScrolled ? "28px" : "50px"}
                  objectFit="cover"
                  borderRadius="md"
                  border="2px solid rgba(255,255,255,0.1)"
                  boxShadow="dark-lg"
                  _hover={{
                    transform: 'scale(1.15)',
                    borderColor: 'blue.300',
                    zIndex: 10
                  }}
                  // Importante para a transição de tamanho ser bonita
                  transition="0.3s cubic-bezier(0.25, 0.8, 0.25, 1)"
                />
              </Link>
            </Tooltip>
          ))}
        </Flex>
      </Box>
    </>
  );
}

const SocialIcon = ({ icon, href, color, hoverColor }) => (
  <Link href={href} isExternal>
    <Icon
      as={icon}
      boxSize={6}
      color={color}
      _hover={{ color: hoverColor, transform: 'scale(1.2)' }}
      transition="0.2s"
    />
  </Link>
);