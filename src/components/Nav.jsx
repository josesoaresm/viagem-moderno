export default function Nav() {
  return (
    <nav className="flex gap-6 justify-center py-4 bg-neutral-100">
      <a href="/" title="Início">
        <img
          src="/imagens/Redes Sociais/logo-home.jpg"
          alt="Home"
          className="h-10"
        />
      </a>

      <a href="/pessoal" title="Pessoal">
        <img
          src="/imagens/Redes Sociais/Meu perfio.png"
          alt="Perfil"
          className="h-10"
        />
      </a>
    </nav>
  )
}
