from repositories.video_repo import VideoRepository

class VideoService:
    """ Serviços de vídeos 
    
        Funções:
        - add_video: Adiciona um novo vídeo
        - search_videos: Busca vídeos pelo título
    """
    def __init__(self, video_repo: VideoRepository):
        self.video_repo = video_repo

    def add_video(self, title: str, link: str):
        """ Adiciona um novo vídeo """
        if not title.strip() or not link.strip():
            raise ValueError("Título e link são obrigatórios")

        if not link.startswith("https://"):
            raise ValueError("Formato de link inválido, deve estar hospedado em um servidor de vídeos públicos como YouTube, Vimeo, etc.")
        
        self.video_repo.save_video(title, link)

    def search_videos(self, title: str):
        """ Busca vídeos pelo título """
        if len(title.strip()) < 2:
            raise ValueError("O título deve ter pelo menos 2 caracteres")

        results = self.video_repo.search_videos(title)

        if not results:
            raise ValueError(f"Nenhum vídeo encontrado com o título: {title}")
        
        return results

    def get_all_videos(self):
        """ Retorna todos os vídeos """
        return self.video_repo.get_all_videos()
    
    def get_top_five_videos(self):
        """ Retorna os cinco vídeos mais curtidos """
        return self.video_repo.get_top_five_videos()

    def get_ver_analises_de_videos(self):
        """ Retorna todas as analises de vídeos """
        return self.video_repo.get_ver_analises_de_videos()

    def remove_video(self, video_id: int):
        """ Remove um vídeo do sistema """
        self.video_repo.remove_video(video_id)