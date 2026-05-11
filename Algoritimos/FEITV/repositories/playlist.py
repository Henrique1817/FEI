from infra.database import get_connection
from models.playlist import Playlist

class PlaylistRepository:
    """ Repositório de playlists 
        Funções:
        - create_playlist: Cria uma nova playlist
        - get_playlist_by_user_id: Busca uma playlist pelo user_id
        - add_video_to_playlist: Adiciona um vídeo a uma playlist
        - remove_video_from_playlist: Remove um vídeo de uma playlist
        - remove_playlist: Remove uma playlist
        - get_all_playlists: Retorna todas as playlists
        - get_video_in_playlist: Busca um vídeo em uma playlist
    """
    def __init__(self):
        self.table = "videos_playlists"
        self.table_playlists = "playlists"

    def create_playlist(self, name: str, user_id: int):
        """ Cria uma nova playlist """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        cursor.execute(
            f"INSERT INTO {self.table_playlists} (name, user_id) VALUES (?, ?)",
            (name, user_id)
        )

        connection.commit()
        connection.close()
        return cursor.lastrowid # Retorna o ID da playlist criada

    def get_playlist_by_user_id(self, user_id: int, name: str = None):
        """ Busca uma playlist pelo user_id e retorna uma lista de playlists """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        if name:
            cursor.execute(
                f"SELECT id, name, user_id FROM {self.table_playlists} WHERE user_id = ? AND name = ?",
                (user_id, name)
            )
        else:
            cursor.execute(
                f"SELECT id, name, user_id FROM {self.table_playlists} WHERE user_id = ?",
                (user_id,)
            )

        tupla = cursor.fetchall() # Retorna uma lista de tuplas com os dados da playlist
        connection.close()

        return [Playlist(id=row[0], name=row[1], user_id=row[2]) for row in tupla]

    def get_playlist_id_by_name(self, id_user: int, name: str):
        """ Busca uma playlist pelo nome 
            SELECT * FROM playlists WHERE user_id = ? AND name = ?
        """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        cursor.execute(
            f"SELECT id, name, user_id FROM {self.table_playlists} WHERE user_id = ? AND name = ?",
            (id_user, name)
        )

        tupla = cursor.fetchone() # Retorna uma tupla com os dados da playlist
        connection.close()
        if not tupla:
            return None
        return Playlist(id=tupla[0], name=tupla[1], user_id=tupla[2])

    def get_playlist_by_id(self, playlist_id: int):
        """ Busca playlist por id 
            SELECT * FROM playlists WHERE id = ?
        """
        connection = get_connection()
        cursor = connection.cursor()

        try:
            cursor.execute(
                f"SELECT id, name, user_id FROM {self.table_playlists} WHERE id = ?",
                (playlist_id,)
            )
            row = cursor.fetchone()
            if not row:
                return None
            return Playlist(id=row[0], name=row[1], user_id=row[2])
        finally:
            connection.close()

    def get_all_playlists(self):
        """ Retorna todas as playlists """
        connection = get_connection()
        cursor = connection.cursor()
        
        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        try:
            cursor.execute(f"SELECT id, name, user_id FROM {self.table_playlists}")
            rows = cursor.fetchall()
            return [Playlist(id=row[0], name=row[1], user_id=row[2]) for row in rows]
        finally:
            connection.close()

    def add_video_to_playlist(self, playlist_id: int, video_id: int):
        """ Insere vídeo na playlist. 
            INSERT INTO videos_playlists (playlist_id, video_id) VALUES (?, ?)
        """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")

        try:
            cursor.execute(
                f"INSERT INTO {self.table} (playlist_id, video_id) VALUES (?, ?)",
                (playlist_id, video_id),
            )
            connection.commit()
        except Exception as e:
            connection.rollback()
            raise ValueError(f"Erro ao adicionar vídeo à playlist: {e}")
        finally:
            connection.close()

    def remove_video_from_playlist(self, playlist_id: int, video_id: int):
        """ Remove um vídeo de uma playlist """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        # Verifica se o vídeo está na playlist
        cursor.execute(
            f"SELECT * FROM {self.table} WHERE playlist_id = ? AND video_id = ?",
            (playlist_id, video_id)
        )
        row = cursor.fetchone() # Retorna uma tupla com os dados do vídeo
        if row is None:
            connection.close()
            raise ValueError("Vídeo não encontrado na playlist")

        # Remove o vídeo da playlist
        cursor.execute(f"DELETE FROM {self.table} WHERE id = ?", (row[0],))
        connection.commit()
        connection.close()

    def remove_playlist(self, playlist_id: int):
        """ Remove uma playlist """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")

        cursor.execute(f"DELETE FROM {self.table} WHERE playlist_id = ?", (playlist_id,))
        cursor.execute(f"DELETE FROM {self.table_playlists} WHERE id = ?", (playlist_id,))
        connection.commit()
        connection.close()

    def get_all_playlists(self):
        """ Retorna todas as playlists """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        cursor.execute(f"SELECT id, name, user_id FROM {self.table_playlists}")
        tupla = cursor.fetchall() # Retorna uma lista de tuplas com os dados das playlists
        connection.close()

        return [Playlist(id=row[0], name=row[1], user_id=row[2]) for row in tupla]

    def get_video_in_playlist(self, playlist_id: int, video_id: int):
        """ Busca um vídeo em uma playlist """
        connection = get_connection()
        cursor = connection.cursor()

        if connection is None:
            raise ValueError("Conexão com o banco de dados não estabelecida")
        
        cursor.execute(f"SELECT * FROM {self.table} WHERE playlist_id = ? AND video_id = ?", (playlist_id, video_id))
        row = cursor.fetchone() # Retorna uma tupla com os dados do vídeo
        connection.close()
        return row is not None

    def get_videos_by_playlist_id(self, playlist_id: int):
        """ Retorna todos os ids de vídeos da playlist """
        connection = get_connection()
        cursor = connection.cursor()
        try:
            cursor.execute(
                f"SELECT video_id FROM {self.table} WHERE playlist_id = ?",
                (playlist_id,)
            )
            rows = cursor.fetchall()
            return [row[0] for row in rows]
        finally:
            connection.close()