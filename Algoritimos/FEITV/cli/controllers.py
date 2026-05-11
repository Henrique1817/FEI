from cli.menus import menu_inicial, menu_principal, menu_principal_admin
from utils.terminal import clear_terminal, pausar
from services.auth_services import AuthServices
from services.video_service import VideoService
from services.playlist_services import PlaylistServices

class AppController:
    """ Controlador da aplicação 
        Funções:
        - iniciar: Loop infinito para a tela inicial (login ou cadastro)
        - fluxo_login: Realiza o login do usuário
        - fluxo_cadastro: Realiza o cadastro do usuário
        - loop_principal: Loop infinito da área logada do sistema
        - fluxo_busca_video: Busca vídeos pelo título
        - fluxo_ver_playlists: Exibe playlists do usuário logado
        - fluxo_criar_playlist: Cria playlist para usuário logado
        - fluxo_excluir_playlist: Exclui playlist do usuário logado
        - fluxo_gerenciar_videos_playlist: Gerencia vídeos em playlist e likes/dislikes
    """
    def __init__(self, auth_services: AuthServices, video_services: VideoService, playlist_services: PlaylistServices):
        self.auth_services = auth_services
        self.video_services = video_services
        self.playlist_services = playlist_services
        self.usuario_logado = None

    def iniciar(self):
        """ Loop infinito para a tela inicial (login ou cadastro) """
        while True:
            opcao = menu_inicial()

            if opcao == "1":
                self.fluxo_login()
            elif opcao == "2":
                self.fluxo_cadastro()
            elif opcao == "0":
                print("Saindo...")
                break
            else:
                print("Opção inválida")
                pausar()

    def fluxo_cadastro(self):
        print("\n-- Cadastro de Usuário --")
        username = input("Digite seu username: ")
        password = input("Digite sua senha: ")

        try: 
            # As validações não são feitas aqui, pois estão no AuthServices
            self.auth_services.register(username, password)
            print("Usuário cadastrado com sucesso! Por favor, faça login para continuar.")
        except ValueError as e:
            print(f"Erro ao cadastrar usuário: {e}")
        pausar()

    def fluxo_login(self):
        """ Realiza o login do usuário """
        print("\n-- Login de Usuário --")
        username = input("Digite seu username: ")
        password = input("Digite sua senha: ")

        try:
            self.usuario_logado = self.auth_services.login(username, password)
            if self.usuario_logado.role == 'admin':
                self.loop_principal_admin()
            else:
                print("Login realizado com sucesso! Bem-vindo ao FEITV!")
                pausar()
                self.loop_principal()
        except ValueError as e:
            print(f"Erro ao fazer login: {e}")
            pausar()

    def loop_principal(self):
        """Loop infinito da área logada do sistema"""
        while self.usuario_logado:
            opcao = menu_principal(self.usuario_logado.username)

            if opcao == '1':
                self.fluxo_busca_video()
            elif opcao == '2':
                self.fluxo_ver_videos_disponiveis()
            elif opcao == '3':
                self.fluxo_ver_playlists()
            elif opcao == '4':
                self.fluxo_criar_playlist()
            elif opcao == '5':
                self.fluxo_excluir_playlist()
            elif opcao == '6':
                self.fluxo_gerenciar_videos_playlist()
            elif opcao == '0':
                self.usuario_logado = None # Faz logout voltando o usuário para None
                print("\nFazendo logout...")
                pausar()
            else:
                print("\n⚠️ Funcionalidade em desenvolvimento...")
                pausar()
                
    def loop_principal_admin(self):
        """Loop infinito da área logada do sistema para o admin"""
        while self.usuario_logado:
            opcao = menu_principal_admin(self.usuario_logado.username)
            if opcao == '1':
                self.fluxo_adicionar_video()
            elif opcao == '2':
                self.fluxo_excluir_video()
            elif opcao == '3':
                self.fluxo_ver_usuarios()
            elif opcao == '4':
                self.fluxo_ver_analises_de_videos()
            elif opcao == '5':
                self.fluxo_ver_top_cinco_videos_mais_curtidos()
            elif opcao == '6':
                self.fluxo_ver_analises_de_playlists()
            elif opcao == '0':
                self.usuario_logado = None # Faz logout voltando o usuário para None
                print("\nFazendo logout...")
                pausar()
            else:
                print("\n⚠️ Funcionalidade em desenvolvimento...")
                pausar()

    def fluxo_adicionar_video(self):
        """ Adiciona um vídeo ao sistema """
        titulo = input("\nDigite o título do vídeo: ")
        link = input("\nDigite o link do vídeo: ")

        try: 
            self.video_services.add_video(titulo, link)
            print("Vídeo adicionado com sucesso!")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_excluir_video(self):
        """ Exclui um vídeo do sistema """
        video_id = input("\nDigite o ID do vídeo que deseja excluir: ")
        try:
            self.video_services.remove_video(int(video_id))
            print("Vídeo excluído com sucesso!")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_ver_usuarios(self):
        """ Exibe todos os usuários do sistema """
        if self.usuario_logado.role == 'admin':
            try:
                usuarios = self.auth_services.get_all_users()
                print("\n--- USUÁRIOS ---")
                for usuario in usuarios:
                    print(f"ID: {usuario.id} - Username: {usuario.username} - Role: {usuario.role}")
            except ValueError as e:
                print(f"\n❌ {e}")
            pausar()
        else:
            print("\n⚠️ Você não tem permissão para esta função")
            pausar()

    def fluxo_ver_analises_de_videos(self):
        """ Exibe analises de vídeos do sistema """
        if self.usuario_logado.role == 'admin':
            try:
                videos = self.video_services.get_ver_analises_de_videos()
                print("\n--- ANÁLISES DE VÍDEOS ---")
                print(f"Quantidade de vídeos: {len(videos)}") # Retorna a quantidade de vídeos
                for video in videos:
                    print(f"ID: {video.id} - Título: {video.title} - Ref TXT: {video.txt_reference_line}")
            except ValueError as e:
                print(f"\n❌ {e}")
            pausar()
        else:
            print("\n⚠️ Você não tem permissão para esta função")
            pausar()

    def fluxo_ver_analises_de_playlists(self):
        """ Exibe analises de playlists do sistema """
        if self.usuario_logado.role == 'admin':
            try:
                playlists = self.playlist_services.get_all_playlists()
                print("\n--- ANÁLISES DE PLAYLISTS ---")
                print(f"Quantidade de playlists: {len(playlists)}") # Retorna a quantidade de playlists
                for playlist in playlists:
                    print(f"ID: {playlist.id} - Nome: {playlist.name} - Usuário: {playlist.user_id}")
            except ValueError as e:
                print(f"\n❌ {e}")
            pausar()
        else:
            print("\n⚠️ Você não tem permissão para esta função")
            pausar()

    def fluxo_ver_top_cinco_videos_mais_curtidos(self):
        """ Exibe top cinco vídeos mais curtidos do sistema """
        if self.usuario_logado.role == 'admin':
            try:
                videos = self.video_services.get_top_five_videos()
                print("\n--- TOP CINCO VÍDEOS MAIS CURTIDOS ---")
                print(f"Quantidade de vídeos: {len(videos)}")
                for video in videos:
                    print(f"Titulo: {video['title']} - Likes: {video['total_likes']}")
            except ValueError as e:
                print(f"\n❌ {e}")
            pausar()
        else:
            print("\n⚠️ Você não tem permissão para esta função")
            pausar()

    def fluxo_busca_video(self):
        """ Busca vídeos pelo título """
        termo = input("\nDigite o nome do vídeo que deseja buscar: ")
        try:
            resultados = self.video_services.search_videos(termo)
            print("\n--- RESULTADOS DA BUSCA ---")
            for video in resultados:
                # Aqui o id pode ser usado para curtir ou adicionar à playlist depois
                print(f"[{video.id}] {video.title} (Ref TXT: {video.txt_reference_line})")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_ver_videos_disponiveis(self):
        """ Exibe vídeos disponíveis para serem adicionados à playlist """
        try:
            videos = self.video_services.get_all_videos()
            print("\n--- VÍDEOS DISPONÍVEIS ---")
            for video in videos:
                print(f"[{video.id}] {video.title} (Ref TXT: {video.txt_reference_line})")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_ver_playlists(self):
        """ Exibe playlists do usuário logado """

        try:
            playlists = self.playlist_services.get_user_playlists(self.usuario_logado.id)
            if not playlists:
                print("\nVocê ainda não possui playlists.")
            else:
                print("\n--- SUAS PLAYLISTS ---")
                for playlist in playlists:
                    print(f"[{playlist.id}] {playlist.name}")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_criar_playlist(self):
        """ Cria playlist para usuário logado """
        nome = input("\nDigite o nome da nova playlist: ")
        try:
            playlist_id = self.playlist_services.create_playlist(nome, self.usuario_logado.id)
            print(f"Playlist criada com sucesso! ID: {playlist_id}")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_excluir_playlist(self):
        """ Exclui playlist do usuário logado """
        playlist_id = input("\nDigite o ID da playlist que deseja excluir: ")
        try:
            self.playlist_services.remove_playlist(int(playlist_id), self.usuario_logado.id)
            print("Playlist excluída com sucesso!")
        except ValueError as e:
            print(f"\n❌ {e}")
        pausar()

    def fluxo_gerenciar_videos_playlist(self):
        """ Gerencia vídeos em playlist e likes/dislikes """
        playlist_name = input("\nDigite o nome da playlist: ")
        
        try:
            playlist_id = self.playlist_services.get_playlist_id_by_name(self.usuario_logado.id, playlist_name)
            videos = self.playlist_services.get_playlist_videos( playlist_id, self.usuario_logado.id)

            print("\n--- VÍDEOS DA PLAYLIST ---")
            if not videos:
                print("Playlist sem vídeos.")
            else:
                for item in videos:
                    video = item["video"]
                    print(
                        f"[{video.id}] {video.title} | Likes: {item['likes']} | Dislikes: {item['dislikes']}"
                    )

            print("\n[1] Adicionar vídeo")
            print("[2] Remover vídeo")
            print("[3] Dar like")
            print("[4] Dar dislike")
            print("[5] Remover reação")
            print("[0] Voltar")
            acao = input("Escolha a ação: ")

            if acao == "1":
                video_id = int(input("ID do vídeo para adicionar: "))
                self.playlist_services.add_video_to_playlist(
                    playlist_id, video_id, self.usuario_logado.id
                )
                print("Vídeo adicionado à playlist!")
            elif acao == "2":
                video_id = int(input("ID do vídeo para remover: "))
                self.playlist_services.remove_video_from_playlist(playlist_id, video_id, self.usuario_logado.id)
                print("Vídeo removido da playlist!")
            elif acao == "3":
                video_id = int(input("ID do vídeo para dar like: "))
                self.playlist_services.react_to_video_in_playlist(
                    playlist_id, self.usuario_logado.id, video_id, "like"
                )
                print("Like registrado com sucesso!")
            elif acao == "4":
                video_id = int(input("ID do vídeo para dar dislike: "))
                self.playlist_services.react_to_video_in_playlist(
                    playlist_id, self.usuario_logado.id, video_id, "dislike"
                )
                print("Dislike registrado com sucesso!")
            elif acao == "5":
                video_id = int(input("ID do vídeo para remover reação: "))
                self.playlist_services.remove_reaction_in_playlist(
                    playlist_id, self.usuario_logado.id, video_id
                )
                print("Reação removida com sucesso!")
        except ValueError as e:
            print(f"\n❌ {e}")
        