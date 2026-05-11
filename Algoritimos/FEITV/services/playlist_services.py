from repositories.playlist import PlaylistRepository
from repositories.video_repo import VideoRepository

class PlaylistServices:
    """ Serviços de playlists """
    def __init__(self, playlist_repo: PlaylistRepository, video_repo: VideoRepository):
        self.playlist_repo = playlist_repo
        self.video_repo = video_repo

    def create_playlist(self, name: str, user_id: int):
        """ Cria uma nova playlist """
        if not name.strip():
            raise ValueError("O nome da playlist é obrigatório")

        existing_playlist = self.playlist_repo.get_playlist_by_user_id(user_id, name)
        for playlist in existing_playlist:
            if playlist.name == name:
                raise ValueError("Uma playlist com este nome já existe para este usuário")

        return self.playlist_repo.create_playlist(name, user_id)

    def add_video_to_playlist(self, playlist_id: int, video_id: int, user_id: int):
        """ Adiciona um vídeo a uma playlist com a validação do usuário (user_id). """

        existing_video = self.video_repo.get_video_by_id(video_id) # Verifica se o vídeo existe
        existing_playlist = self.playlist_repo.get_playlist_by_id(playlist_id) # Verifica se a playlist existe
        existing_video_in_playlist = self.playlist_repo.get_video_in_playlist(playlist_id, video_id) # Verifica se o vídeo está na playlist

        if not existing_playlist:
            raise ValueError("Playlist não encontrada")

        if existing_playlist.user_id != user_id:
            raise ValueError("Você não pode adicionar vídeo a playlist de outro usuário")

        if not existing_video:
            raise ValueError("Vídeo não encontrado")

        if existing_video_in_playlist:
            raise ValueError("Vídeo já está na playlist")

        # Tabela videos_playlists só tem playlist_id e video_id (user_id fica em playlists).
        return self.playlist_repo.add_video_to_playlist(playlist_id, video_id)

    def remove_video_from_playlist(self, playlist_id: int, video_id: int, user_id: int):
        """ Remove um vídeo de uma playlist """
        existing_video = self.video_repo.get_video_by_id(video_id)
        existing_playlist = self.playlist_repo.get_playlist_by_id(playlist_id)
        existing_video_in_playlist = self.playlist_repo.get_video_in_playlist(playlist_id, video_id)
        
        if not existing_playlist:
            raise ValueError("Playlist não encontrada")

        if existing_playlist.user_id != user_id:
            raise ValueError("Você não pode remover vídeo de playlist de outro usuário")

        if not existing_video:
            raise ValueError("Vídeo não encontrado")

        if not existing_video_in_playlist:
            raise ValueError("Vídeo não encontrado na playlist")

        return self.playlist_repo.remove_video_from_playlist(playlist_id, video_id)

    def remove_playlist(self, playlist_id: int, user_id: int):
        """ Remove playlist do usuário """
        existing_playlist = self.playlist_repo.get_playlist_by_id(playlist_id)
        
        if not existing_playlist:
            raise ValueError("Playlist não encontrada")
        
        if existing_playlist.user_id != user_id:
            raise ValueError("Você não pode excluir playlist de outro usuário")
        
        self.playlist_repo.remove_playlist(playlist_id)

    def get_user_playlists(self, user_id: int):
        """ Lista playlists do usuário """
        return self.playlist_repo.get_playlist_by_user_id(user_id)

    def get_playlist_id_by_name(self, id_user: int, name: str):
        """ Busca playlist por nome e retorna o id da playlist """
        playlist = self.playlist_repo.get_playlist_id_by_name(id_user, name)
        if not playlist:
            raise ValueError("Playlist não encontrada")
        return playlist.id

    def get_playlist_videos(self, playlist_id: int, user_id: int):
        """ Lista vídeos de uma playlist com contagem de likes/dislikes """
        playlist = self.playlist_repo.get_playlist_by_id(playlist_id)
        if not playlist:
            raise ValueError("Playlist não encontrada")
        if playlist.user_id != user_id:
            raise ValueError("Você não pode acessar playlist de outro usuário")

        video_ids = self.playlist_repo.get_videos_by_playlist_id(playlist_id)
        videos = []
        for video_id in video_ids:
            video = self.video_repo.get_video_by_id(video_id)
            if not video:
                continue
            counts = self.video_repo.get_video_reaction_counts(video_id)
            videos.append(
                {
                    "video": video,
                    "likes": counts["like"],
                    "dislikes": counts["dislike"],
                }
            )
        return videos

    def get_all_playlists(self):
        """ Retorna todas as playlists """
        try:
            return self.playlist_repo.get_all_playlists()
        except ValueError as e:
            raise ValueError(f"Erro ao buscar todas as playlists: {e}")

    def react_to_video_in_playlist(self, playlist_id: int, user_id: int, video_id: int, reaction_type: str):
        """ Registra like ou dislike para vídeo que está na playlist """
        if reaction_type not in ("like", "dislike"):
            raise ValueError("Reação inválida")

        playlist = self.playlist_repo.get_playlist_by_id(playlist_id)
        if not playlist:
            raise ValueError("Playlist não encontrada")
        if playlist.user_id != user_id:
            raise ValueError("Você não pode interagir em playlist de outro usuário")

        if not self.playlist_repo.get_video_in_playlist(playlist_id, video_id):
            raise ValueError("Vídeo não encontrado na playlist")

        if not self.video_repo.get_video_by_id(video_id):
            raise ValueError("Vídeo não encontrado")

        self.video_repo.set_video_reaction(user_id, video_id, reaction_type)

    def remove_reaction_in_playlist(self, playlist_id: int, user_id: int, video_id: int):
        """ Remove reação para vídeo da playlist """
        playlist = self.playlist_repo.get_playlist_by_id(playlist_id)
        if not playlist:
            raise ValueError("Playlist não encontrada")
        if playlist.user_id != user_id:
            raise ValueError("Você não pode interagir em playlist de outro usuário")
        if not self.playlist_repo.get_video_in_playlist(playlist_id, video_id):
            raise ValueError("Vídeo não encontrado na playlist")
        self.video_repo.remove_video_reaction(user_id, video_id)