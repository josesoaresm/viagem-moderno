import { Box, Text } from '@chakra-ui/react';

export default function Section({ children, ...props }) {
  return (
    <Box 
      as="section" 
      my={8} 
      p={4} 
      bg="gray.50" 
      borderRadius="md" 
      boxShadow="sm"
      {...props} // Permite passar outras props se precisar
    >
      <Text fontSize="lg" lineHeight="tall" color="gray.700">
        {children}
      </Text>
    </Box>
  );
}