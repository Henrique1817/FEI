from utils.terminal import clear_terminal, pausar


def menu_inicial():
    """ Menu inicial 
        Funções:
        - Fazer Login
        - Cadastrar usuário
        - Sair
    """
    clear_terminal()
    print("=" * 40)
    print("      FEITV - Filmes e Séries Online      ")
    print("=" * 40)
    print("[ 1 ] Fazer Login")
    print("[ 2 ] Cadastrar usuário")
    print("[ 0 ] Sair")
    print("=" * 40)
    return input("Selecione uma opção: ")

def menu_principal(nome_usuario: str):
    """ Menu principal 
        Funções:
        - Buscar vídeos
        - Ver vídeos disponíveis
        - Ver playlists
        - Criar playlist
        - Excluir playlist
        - Gerenciar vídeos da playlist
        - Sair
    """
    clear_terminal()
    print("=" * 40)
    print(f"Bem-vindo, {nome_usuario}!")
    print("=" * 40)
    print("[ 1 ] Buscar vídeos")
    print("[ 2 ] Ver vídeos disponíveis")
    print("[ 3 ] Ver playlists")
    print("[ 4 ] Criar playlist")
    print("[ 5 ] Excluir playlist")
    print("[ 6 ] Gerenciar vídeos da playlist")
    print("[ 0 ] Sair")
    print("=" * 40)
    return input("Selecione uma opção: ")

def menu_principal_admin(nome_usuario: str):
    """ Menu principal 
        Funções:
        - Adicionar vídeos
        - Excluir vídeos
        - Ver usuários
        - Ver total de vídeos
        - Ver Top cinco vídeos mais curtidos
        - Ver análises de playlists
        - Sair
    """
    clear_terminal()
    print("=" * 40)
    print(f"Bem-vindo, {nome_usuario}!")
    print("=" * 40)
    print("[ 1 ] Adicionar vídeos")
    print("[ 2 ] Excluir vídeos")
    print("[ 3 ] Ver usuários")
    print("[ 4 ] Ver total de vídeos")
    print("[ 5 ] Ver Top cinco vídeos mais curtidos")
    print("[ 6 ] Ver análises de playlists")
    print("[ 0 ] Sair")
    print("=" * 40)
    return input("Selecione uma opção: ")
