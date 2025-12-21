import { Box, VStack } from '@chakra-ui/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MemoryCard from '../components/MemoryCard'; // Importando o novo componente

export default function Home() {
  return (
    <Box>
      <Header />

      {/* Main sem travas de largura para ocupar a tela toda (Full Width) */}
      <Box as="main" w="100%">
        
        {/* Container das Seções (sem espaçamento entre elas) */}
        <VStack spacing={0} w="100%">
          
          {/* SEÇÃO 1 - Estrada */}
          <MemoryCard 
            imageSrc="/images/estrada.jpg"
            reverse={false} // Imagem Esquerda | Texto Direita
            title="A Caminho de Paraty"
            bgColor="white" // Fundo Branco
          >
            Em julho de 2018, fiz uma viagem solo pela BR 101, avançando em direção à divisa entre São Paulo e Rio de Janeiro. Faltavam ainda 23 quilômetros para chegar a Paraty. Ao alcançar meu destino, decidi descansar um pouco antes de retornar a Ubatuba, completando assim um percurso total de 172 quilômetros. A jornada foi realizada durante a manhã, aproveitando o tempo bom e ensolarado.
          </MemoryCard>
          
          {/* SEÇÃO 2 - Queimadas */}
          <MemoryCard 
            imageSrc="/images/paraty.jpg"
            reverse={true} // Texto Esquerda | Imagem Direita
            title="Desafios na Rodovia"
            bgColor="gray.50" // Fundo Cinza BEM clarinho (quase imperceptível, mas dá contraste)
          >
            Indo para Ubatuba, pela Rodovia Carvalho Pinto. Era mês de setembro e a paisagem sofria. Muitas queimadas transformavam o horizonte. A fumaça era um perigo constante e trazia uma tristeza profunda ao ver esta região, que é tão bonita, encoberta e cinzenta.
          </MemoryCard>

          {/* SEÇÃO 3 - Lago */}
          <MemoryCard 
            imageSrc="/images/capt-m.jpg"
            reverse={false} // Imagem Esquerda | Texto Direita
            title="O Mar de Minas"
            bgColor="white" // Volta para o Branco
          >
             O Lago de Furnas em Capitólio, Minas Gerais, é uma verdadeira joia natural. Parte da grandiosa Represa de Furnas, uma das maiores do Brasil com 1.440 km². Conhecido carinhosamente como o "mar de Minas", impressiona qualquer viajante com sua imponência e beleza azul.
          </MemoryCard>

        </VStack>

      </Box>

      <Footer />
    </Box>
  );
}