from infra.database import setup_database
from repositories.user_repo import UserRepository
from repositories.video_repo import VideoRepository
from repositories.playlist import PlaylistRepository
from services.auth_services import AuthServices
from services.video_service import VideoService
from services.playlist_services import PlaylistServices
from cli.controllers import AppController

def main():
    # 1. Configura o banco (cria arquivo e tabelas se não existirem)
    setup_database()

    # 2. Instancia os Repositórios
    user_repo = UserRepository()
    video_repo = VideoRepository()
    playlist_repo = PlaylistRepository()

    # 3. Instancia os Serviços passando os repositórios (Injeção de dependência)
    auth_service = AuthServices(user_repo)
    video_service = VideoService(video_repo)
    playlist_service = PlaylistServices(playlist_repo, video_repo)

    # 4. Instancia o Controlador visual passando os serviços
    app = AppController(auth_service, video_service, playlist_service)

    # 5. Roda a aplicação
    app.iniciar()

if __name__ == "__main__":
    main()